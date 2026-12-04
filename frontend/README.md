# True or AI — Frontend

React + Vite + Tailwind CSS frontend. It performs **no AI detection**: all findings come from the Flask backend. Without a backend, only clearly labelled demo data is shown.

## Setup on Windows (VS Code)

1. Install Node.js LTS from https://nodejs.org (version 22.12 or newer is a safe choice).
2. Unzip so that you have `your-project\frontend\package.json` (not `frontend\frontend`).
   If you already have files in `frontend\`, back them up first.
3. In VS Code: File > Open Folder > your project, then Terminal > New Terminal.
4. Run:

```
cd frontend
npm install
npm run dev
```

5. Open http://localhost:5173

If PowerShell says "running scripts is disabled", use a **Command Prompt** terminal, or type `npm.cmd` instead of `npm`.

Production build: `npm run build`, then `npm run preview`.

If `.env` is missing: `copy .env.example .env`. Restart `npm run dev` after editing it.

## Manual test checklist

| Test | Expected |
|---|---|
| Open `/` and click each navbar link | Page or section opens |
| Open `/dashboard` with no backend | DEMO DATA banner and labels |
| Upload a PNG, JPG or WebP | Preview, name, size, format, dimensions |
| Upload a GIF, a renamed text file, or a file over 10 MB | Error message |
| Drag and drop, Replace, Remove | All work |
| Click Analyse Image with no backend | Error and Retry; no result is invented |
| Search and filter in History | List updates |
| Open a report, Print / Save PDF, Download JSON | Report is marked DEMO |
| Narrow the browser to phone width | Menus collapse |

## Before your demonstration

Edit `src/data/siteInfo.js` (name, college, email).
Re-check `src/data/generators.js`, since provider features change.

## Backend contract

Base URL comes from `VITE_API_BASE_URL`.

| Endpoint | Returns |
|---|---|
| `POST /api/analyze` (multipart, field `image`) | one analysis object |
| `GET /api/history` | an array of analysis objects, or `{ "items": [...] }` |
| `GET /api/analysis/:id` | one analysis object |

Errors: use a 4xx/5xx status with `{ "error": "message" }`.

Analysis object. This shows the shape only; the values are placeholders.

```json
{
  "id": "string, required",
  "created_at": "2026-12-04T13:00:00+05:30",
  "classification": "INCONCLUSIVE",
  "generator": null,
  "confidence": null,
  "confidence_basis": null,
  "image": { "filename": "photo.jpg", "size": 12345, "format": "JPEG",
             "width": 800, "height": 600, "url": "/uploads/photo.jpg" },
  "metadata":  { "status": "Not Detected",  "summary": "...", "details": [{ "label": "...", "value": "..." }] },
  "c2pa":      { "status": "Not Detected",  "summary": "...", "details": [] },
  "watermark": { "status": "Not Supported", "summary": "...", "details": [] },
  "forensics": { "status": "Inconclusive",  "summary": "...", "details": [] },
  "supporting_evidence": [],
  "explanation": "..."
}
```

- `classification`: `AI_GENERATED`, `CAMERA_ORIGIN_EVIDENCE`, `POSSIBLY_AI`, `MIXED_OR_EDITED`, `INCONCLUSIVE`
- `status`: Verified, Supporting Evidence, Weak Evidence, Not Detected, Not Supported, Inconclusive, Error (`NOT_DETECTED` style also works)
- `confidence`: 0 to 1. Shown only if `confidence_basis` is also given, and never for `INCONCLUSIVE`.
- `image.url` is needed for thumbnails in History.
- Unknown values are shown as Inconclusive.

### Enable CORS in Flask (required)

```
pip install flask flask-cors
```

```python
from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 11 * 1024 * 1024  # 10 MB file plus form overhead
CORS(app, resources={r"/api/*": {"origins": ["http://localhost:5173", "http://127.0.0.1:5173"]}})
```

Without CORS the browser blocks responses, and the app behaves as if the backend is offline (including showing demo data).

The backend must validate file type and size again; browser checks can be bypassed.
