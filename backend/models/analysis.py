
from datetime import datetime, timezone

from extensions import db


class Analysis(db.Model):

    __tablename__ = "analyses"

    id = db.Column(db.String(36), primary_key=True)

    filename = db.Column(db.String(255), nullable=False)

    stored_filename = db.Column(db.String(255), nullable=False)

    file_format = db.Column(db.String(20), nullable=False)

    file_size = db.Column(db.BigInteger, nullable=False)

    width = db.Column(db.Integer, nullable=False)

    height = db.Column(
        db.Integer,
        nullable=False
    )

    classification = db.Column(
        db.String(50),
        nullable=False,
        default="INCONCLUSIVE"
    )

    generator = db.Column(
        db.String(100),
        nullable=True
    )

    confidence = db.Column(
        db.Float,
        nullable=True
    )

    metadata_json = db.Column(
        db.JSON,
        nullable=True
    )

    # OpenAI Content Provenance API results
    c2pa_json = db.Column(
        db.JSON,
        nullable=True
    )

    synthid_json = db.Column(
        db.JSON,
        nullable=True
    )

    forensic_json = db.Column(
        db.JSON, 
        nullable=True)

    provenance_checked = db.Column(
        db.Boolean,
        nullable=False,
        default=False
    )

    provenance_error = db.Column(
        db.String(500),
        nullable=True
    )

    created_at = db.Column(
        db.DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(timezone.utc)
    )
