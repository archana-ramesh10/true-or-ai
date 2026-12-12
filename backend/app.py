
import os
import uuid
import requests

from datetime import datetime, timezone

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

from PIL import Image, ExifTags, UnidentifiedImageError
from werkzeug.utils import secure_filename

from sqlalchemy import text

from config import Config
from extensions import db
from models.analysis import Analysis

from services.forensics import analyze_forensics
from services.classifier import classify_image


# ---------------------------------
# Configuration
# ---------------------------------

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")

MAX_FILE_SIZE = 10 * 1024 * 1024

OPENAI_PROVENANCE_URL = (
    "https://api.openai.com/v1/content_provenance_checks"
)

ALLOWED_FORMATS = {
    "JPEG": ".jpg",
    "PNG": ".png",
    "WEBP": ".webp"
}

MIME_TYPES = {
    "JPEG": "image/jpeg",
    "PNG": "image/png",
    "WEBP": "image/webp"
}

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

app = Flask(__name__)

app.config.from_object(Config)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = MAX_FILE_SIZE

db.init_app(app)

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": [
                "http://localhost:5173",
                "http://127.0.0.1:5173"
            ]
        }
    }
)


# ---------------------------------
# Health check
# ---------------------------------

@app.route("/api/health", methods=["GET"])
def health():

    return jsonify({
        "status": "success",
        "message": "True or AI backend is running",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }), 200


# ---------------------------------
# Metadata extraction
# ---------------------------------

def extract_metadata(image):

    metadata = []
    exif_data = image.getexif()

    for tag_id, value in exif_data.items():

        tag_name = ExifTags.TAGS.get(
            tag_id,
            str(tag_id)
        )

        metadata.append({
            "label": str(tag_name),
            "value": str(value)[:300]
        })

    return metadata


# ---------------------------------
# OpenAI Content Provenance API
# ---------------------------------

def check_openai_provenance(image_path, filename, image_format):

    api_key = os.getenv("OPENAI_API_KEY")

    if not api_key:
        return {
            "checked": False,
            "c2pa": None,
            "synthid": None,
            "error": "OPENAI_API_KEY is not configured."
        }

    try:

        with open(image_path, "rb") as image_file:

            response = requests.post(
                OPENAI_PROVENANCE_URL,
                headers={
                    "Authorization": f"Bearer {api_key}"
                },
                files={
                    "file": (
                        filename,
                        image_file,
                        MIME_TYPES[image_format]
                    )
                },
                timeout=60
            )

        response.raise_for_status()

        data = response.json()
        results = data.get("results", [])

        c2pa_result = None
        synthid_result = None

        for item in results:

            if item.get("type") == "c2pa":
                c2pa_result = item

            elif item.get("type") == "synthid":
                synthid_result = item

        return {
            "checked": True,
            "c2pa": c2pa_result,
            "synthid": synthid_result,
            "error": None
        }

    except requests.exceptions.RequestException as error:

        app.logger.warning(
            "OpenAI provenance request failed: %s",
            str(error)
        )

        return {
            "checked": False,
            "c2pa": None,
            "synthid": None,
            "error": "OpenAI provenance verification failed."
        }

    except (ValueError, TypeError):

        app.logger.exception(
            "Invalid response from OpenAI provenance API"
        )

        return {
            "checked": False,
            "c2pa": None,
            "synthid": None,
            "error": "Invalid response from provenance service."
        }


# ---------------------------------
# C2PA result formatting
# ---------------------------------

def format_c2pa(record):

    result = record.c2pa_json

    if not record.provenance_checked:

        return {
            "status": (
                "Error"
                if record.provenance_error
                else "Not Supported"
            ),
            "summary": (
                record.provenance_error
                or "C2PA verification was not performed."
            ),
            "details": []
        }

    if not result:

        return {
            "status": "Inconclusive",
            "summary": "No C2PA result was returned for this image.",
            "details": []
        }

    outcome = result.get("outcome")
    validation = result.get("validation_state")

    if outcome == "detected" and validation in ("trusted", "valid"):

        status = "Verified"
        summary = "A supported OpenAI C2PA provenance signal was detected."

    elif outcome == "not_detected" and validation == "not_present":

        status = "Not Detected"
        summary = "No C2PA manifest was present in the image."

    else:

        status = "Inconclusive"
        summary = "The C2PA result does not establish trusted OpenAI provenance."

    details = [
        {"label": "Outcome", "value": str(outcome or "Unknown")},
        {"label": "Validation State", "value": str(validation or "Unknown")},
        {"label": "Issuer", "value": str(result.get("issuer") or "Not available")},
        {"label": "Model", "value": str(result.get("model") or "Not available")},
        {"label": "Generated At", "value": str(result.get("generated_at") or "Not available")}
    ]

    return {
        "status": status,
        "summary": summary,
        "details": details
    }


# ---------------------------------
# SynthID result formatting
# ---------------------------------

def format_synthid(record):

    result = record.synthid_json

    if not record.provenance_checked:

        return {
            "status": (
                "Error"
                if record.provenance_error
                else "Not Supported"
            ),
            "summary": (
                record.provenance_error
                or "SynthID verification was not performed."
            ),
            "details": []
        }

    if not result:

        return {
            "status": "Inconclusive",
            "summary": "No SynthID result was returned for this image.",
            "details": []
        }

    outcome = result.get("outcome")

    if outcome == "detected":

        status = "Verified"
        summary = "A supported SynthID watermark was detected."

    elif outcome == "not_detected":

        status = "Not Detected"
        summary = "No supported SynthID watermark was detected."

    else:

        status = "Inconclusive"
        summary = "The SynthID result is inconclusive."

    details = [
        {"label": "Outcome", "value": str(outcome or "Unknown")},
        {"label": "Model", "value": str(result.get("model") or "Not available")},
        {"label": "Generated At", "value": str(result.get("generated_at") or "Not available")}
    ]

    return {
        "status": status,
        "summary": summary,
        "details": details
    }


# ---------------------------------
# Image analysis API
# ---------------------------------

@app.route("/api/analyze", methods=["POST"])
def analyze_image():

    if "image" not in request.files:
        return jsonify({
            "error": "No image file was provided."
        }), 400

    file = request.files["image"]

    if not file.filename:
        return jsonify({
            "error": "Please select an image."
        }), 400

    filename = secure_filename(file.filename)

    if not filename:
        return jsonify({
            "error": "Invalid filename."
        }), 400

    save_path = None

    try:

        image = Image.open(file.stream)
        image_format = image.format

        if image_format not in ALLOWED_FORMATS:
            return jsonify({
                "error": "Only PNG, JPG, JPEG and WebP images are supported."
            }), 400

        image.verify()

        file.stream.seek(0)
        image = Image.open(file.stream)

        width, height = image.size
        metadata = extract_metadata(image)

        analysis_id = str(uuid.uuid4())

        saved_filename = (
            analysis_id + ALLOWED_FORMATS[image_format]
        )

        save_path = os.path.join(
            UPLOAD_FOLDER,
            saved_filename
        )

        file.stream.seek(0)

        with open(save_path, "wb") as output:
            output.write(file.stream.read())

        file_size = os.path.getsize(save_path)

        # OpenAI provenance verification
        provenance = check_openai_provenance(
            save_path,
            filename,
            image_format
        )

        # Image forensic analysis
        try:

            forensic_result = analyze_forensics(save_path)

        except Exception:

            app.logger.exception(
                "Forensic analysis failed for image %s",
                filename
            )

            forensic_result = {
                "status": "Inconclusive",
                "summary": "Forensic analysis could not be completed.",
                "details": []
            }

        # Evidence-based classification
        classification_result = classify_image(
            provenance["c2pa"],
            provenance["synthid"],
            forensic_result
        )

        # Save analysis to PostgreSQL
        analysis_record = Analysis(
            id=analysis_id,
            filename=filename,
            stored_filename=saved_filename,
            file_format=image_format,
            file_size=file_size,
            width=width,
            height=height,

            classification=classification_result["classification"],
            generator=classification_result["generator"],
            confidence=classification_result["confidence"],

            metadata_json=metadata,

            c2pa_json=provenance["c2pa"],
            synthid_json=provenance["synthid"],
            provenance_checked=provenance["checked"],
            provenance_error=provenance["error"],

            forensic_json=forensic_result
        )

        db.session.add(analysis_record)
        db.session.commit()

        return jsonify(
            format_analysis(analysis_record)
        ), 200

    except (
        UnidentifiedImageError,
        OSError,
        ValueError
    ):

        db.session.rollback()

        if save_path and os.path.exists(save_path):
            os.remove(save_path)

        return jsonify({
            "error": "The uploaded file is not a valid or readable image."
        }), 400

    except Exception:

        db.session.rollback()

        if save_path and os.path.exists(save_path):
            os.remove(save_path)

        app.logger.exception("Image analysis failed")

        return jsonify({
            "error": "Image analysis could not be saved. Please try again."
        }), 500


# ---------------------------------
# File size error handler
# ---------------------------------

@app.errorhandler(413)
def file_too_large(error):

    return jsonify({
        "error": "Image size exceeds the 10 MB limit."
    }), 413


# ---------------------------------
# Database health check
# ---------------------------------

@app.route("/api/db-health", methods=["GET"])
def database_health():

    try:

        db.session.execute(text("SELECT 1"))

        return jsonify({
            "status": "success",
            "message": "PostgreSQL database connected successfully",
            "database": "true_or_ai"
        }), 200

    except Exception:

        db.session.rollback()

        app.logger.exception("Database connection failed")

        return jsonify({
            "status": "error",
            "message": "Database connection failed"
        }), 500


# ---------------------------------
# Serve uploaded images
# ---------------------------------

@app.route("/api/image/<string:analysis_id>", methods=["GET"])
def get_uploaded_image(analysis_id):

    record = db.session.get(Analysis, analysis_id)

    if record is None:
        return jsonify({
            "error": "Image not found."
        }), 404

    return send_from_directory(
        UPLOAD_FOLDER,
        record.stored_filename
    )


# ---------------------------------
# Format database record
# ---------------------------------

def format_analysis(record):

    metadata_details = record.metadata_json or []

    c2pa = record.c2pa_json or {}
    synthid = record.synthid_json or {}

    supporting_evidence = []

    if (
        c2pa.get("outcome") == "detected"
        and c2pa.get("validation_state") in ("trusted", "valid")
    ):

        supporting_evidence.append(
            "Trusted OpenAI C2PA provenance detected."
        )

    if synthid.get("outcome") == "detected":

        supporting_evidence.append(
            "Supported SynthID watermark detected."
        )

    return {
        "id": record.id,

        "created_at": (
            record.created_at.isoformat()
            if record.created_at else None
        ),

        "classification": record.classification,
        "generator": record.generator,
        "confidence": record.confidence,
        "confidence_basis": None,

        "image": {
            "filename": record.filename,
            "size": record.file_size,
            "format": record.file_format,
            "width": record.width,
            "height": record.height,
            "url": f"/api/image/{record.id}"
        },

        "metadata": {
            "status": (
                "Supporting Evidence"
                if metadata_details else "Not Detected"
            ),
            "summary": (
                "Basic image metadata extracted. "
                "Metadata alone cannot establish image origin."
            ),
            "details": metadata_details
        },

        "c2pa": format_c2pa(record),

        "watermark": format_synthid(record),

        "forensics": (
            record.forensic_json or {
                "status": "Inconclusive",
                "summary": "Forensic analysis is not available for this record.",
                "details": []
            }
        ),

        "supporting_evidence": supporting_evidence,

        "explanation": (
            "This classification is based on supported provenance evidence. "
            "Forensic measurements are exploratory and are not independently "
            "used to determine image origin. Absence of a detected signal "
            "does not prove human creation."
        )
    }


# ---------------------------------
# Analysis history
# ---------------------------------

@app.route("/api/history", methods=["GET"])
def get_history():

    try:

        records = Analysis.query.order_by(
            Analysis.created_at.desc()
        ).all()

        return jsonify({
            "items": [
                format_analysis(record)
                for record in records
            ]
        }), 200

    except Exception:

        db.session.rollback()

        app.logger.exception("Could not retrieve analysis history")

        return jsonify({
            "error": "Could not retrieve analysis history."
        }), 500


# ---------------------------------
# Get individual analysis
# ---------------------------------

@app.route("/api/analysis/<string:analysis_id>", methods=["GET"])
def get_analysis(analysis_id):

    try:

        record = db.session.get(Analysis, analysis_id)

        if record is None:
            return jsonify({
                "error": "Analysis record not found."
            }), 404

        return jsonify(format_analysis(record)), 200

    except Exception:

        db.session.rollback()

        app.logger.exception("Could not retrieve analysis")

        return jsonify({
            "error": "Could not retrieve analysis report."
        }), 500


# ---------------------------------
# Start Flask server
# ---------------------------------

if __name__ == "__main__":

    with app.app_context():
        db.create_all()

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
