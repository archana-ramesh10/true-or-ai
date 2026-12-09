
import cv2
import numpy as np


def analyze_forensics(image_path):
    """
    Extract basic image forensic indicators.

    These measurements are exploratory signals only.
    They cannot independently determine whether an image
    was created by AI or captured by a camera.
    """

    image = cv2.imread(image_path, cv2.IMREAD_COLOR)

    if image is None:
        return {
            "status": "Inconclusive",
            "summary": "The image could not be processed for forensic analysis.",
            "details": []
        }

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    # 1. High-frequency residual analysis
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)

    residual = (
        gray.astype(np.float32)
        - blurred.astype(np.float32)
    )

    noise_level = float(np.std(residual))

    # 2. Image texture analysis
    laplacian = cv2.Laplacian(
        gray,
        cv2.CV_64F
    )

    texture_variation = float(
        np.var(laplacian)
    )

    # 3. Frequency-domain analysis
    frequency = np.fft.fft2(gray.astype(np.float32))

    shifted = np.fft.fftshift(frequency)

    magnitude = np.log1p(np.abs(shifted))

    height, width = gray.shape

    center_y = height // 2
    center_x = width // 2

    y, x = np.ogrid[:height, :width]

    distance = np.sqrt(
        (x - center_x) ** 2
        + (y - center_y) ** 2
    )

    radius = min(height, width) * 0.25

    high_frequency_mask = distance > radius

    total_energy = float(np.sum(magnitude))

    high_frequency_energy = float(
        np.sum(magnitude[high_frequency_mask])
    )

    frequency_ratio = (
        high_frequency_energy / total_energy
        if total_energy > 0 else 0.0
    )

    # Measurements are reported, not interpreted
    # as proof of AI or human image origin.

    details = [
        {
            "label": "Noise Residual Level",
            "value": round(noise_level, 4)
        },
        {
            "label": "Texture Variation",
            "value": round(texture_variation, 4)
        },
        {
            "label": "High-Frequency Energy Ratio",
            "value": round(frequency_ratio, 4)
        },
        {
            "label": "Image Width",
            "value": width
        },
        {
            "label": "Image Height",
            "value": height
        }
    ]

    return {
        "status": "Inconclusive",
        "summary": (
            "Image noise, texture and frequency characteristics "
            "were measured. These indicators are not independently "
            "reliable for determining whether an image is AI-generated."
        ),
        "details": details
    }
