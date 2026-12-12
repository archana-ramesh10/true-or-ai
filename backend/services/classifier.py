
def classify_image(c2pa, synthid, forensic_result=None):
    """
    Classify an image using supported provenance evidence.

    Forensic measurements alone are not sufficient to
    establish whether an image is AI-generated or human-created.
    """

    c2pa = c2pa or {}
    synthid = synthid or {}

    evidence = []
    generator = None

    c2pa_detected = (
        c2pa.get("outcome") == "detected"
        and c2pa.get("validation_state") in ("trusted", "valid")
    )

    synthid_detected = synthid.get("outcome") == "detected"

    if c2pa_detected:
        evidence.append(
            "Trusted OpenAI C2PA provenance detected."
        )

        generator = "OpenAI"

    if synthid_detected:
        evidence.append(
            "Supported SynthID watermark detected."
        )

        if not generator:
            generator = "Google / SynthID-supported source"

    if c2pa_detected or synthid_detected:
        return {
            "classification": "AI_GENERATED",
            "generator": generator,
            "confidence": None,
            "confidence_basis": None,
            "supporting_evidence": evidence,
            "explanation": (
                "Supported AI-related provenance evidence was detected. "
                "This identifies a supported provenance signal, not "
                "necessarily the complete editing or generation history."
            )
        }

    return {
        "classification": "INCONCLUSIVE",
        "generator": None,
        "confidence": None,
        "confidence_basis": None,
        "supporting_evidence": [],
        "explanation": (
            "No supported positive provenance signal was detected. "
            "This does not establish that the image was captured by "
            "a camera or created by a human."
        )
    }
