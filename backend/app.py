
import os
import uuid
from datetime import datetime, timezone

from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image, ExifTags, UnidentifiedImageError
from werkzeug.utils import secure_filename


# -------------------------------
# Configuration
# -------------------------------

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")

MAX_FILE_SIZE = 10 * 1024 * 1024

ALLOWED_FORMATS = {
    "JPEG": ".jpg",
    "PNG": ".png",
    "WEBP": ".webp"
}

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

app = Flask(__name__)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = MAX_FILE_SIZE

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


# -------------------------------
# Health check API
# -------------------------------

@app.route("/api/health", methods=["GET"])
def health():

    return jsonify({
        "status": "success",
        "message": "True or AI backend is running",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }), 200


# -------------------------------
# Image metadata extraction
# -------------------------------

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


# -------------------------------
# Image analysis API
# -------------------------------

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

    try:

        # Read image and verify actual format
        image = Image.open(file.stream)

        image_format = image.format

        if image_format not in ALLOWED_FORMATS:
            return jsonify({
                "error": "Only PNG, JPG, JPEG and WebP images are supported."
            }), 400

        image.verify()

        # Reopen after verification
        file.stream.seek(0)
        image = Image.open(file.stream)

        width, height = image.size

        # Extract metadata
        metadata = extract_metadata(image)

        # Generate unique analysis ID
        analysis_id = str(uuid.uuid4())

        extension = ALLOWED_FORMATS[image_format]

        saved_filename = analysis_id + extension

        save_path = os.path.join(
            UPLOAD_FOLDER,
            saved_filename
        )

        # Save uploaded image
        file.stream.seek(0)

        with open(save_path, "wb") as output:
            output.write(file.stream.read())

        file_size = os.path.getsize(save_path)

        # Build analysis response
        result = {

            "id": analysis_id,

            "created_at": datetime.now(
                timezone.utc
            ).isoformat(),

            "classification": "INCONCLUSIVE",

            "generator": None,

            "confidence": None,

            "confidence_basis": None,

            "image": {
                "filename": filename,
                "size": file_size,
                "format": image_format,
                "width": width,
                "height": height,
                "url": None
            },

            "metadata": {
                "status": (
                    "Supporting Evidence"
                    if metadata else "Not Detected"
                ),
                "summary": (
                    "Basic image metadata extracted. "
                    "Metadata alone cannot establish image origin."
                ),
                "details": metadata
            },

            "c2pa": {
                "status": "Not Supported",
                "summary": "C2PA verification is not implemented yet.",
                "details": []
            },

            "watermark": {
                "status": "Not Supported",
                "summary": "Watermark verification is not implemented yet.",
                "details": []
            },

            "forensics": {
                "status": "Inconclusive",
                "summary": "Forensic analysis is not implemented yet.",
                "details": []
            },

            "supporting_evidence": [],

            "explanation": (
                "Image uploaded successfully. Basic metadata "
                "was extracted. Additional analysis is required "
                "to determine the image origin."
            )
        }

        return jsonify(result), 200

    except (
        UnidentifiedImageError,
        OSError,
        ValueError
    ):

        return jsonify({
            "error": "The uploaded file is not a valid or readable image."
        }), 400


# -------------------------------
# File size error handler
# -------------------------------

@app.errorhandler(413)
def file_too_large(error):

    return jsonify({
        "error": "Image size exceeds the 10 MB limit."
    }), 413


# -------------------------------
# Start Flask server
# -------------------------------

if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
