// DEMO DATA ONLY. Nothing in this file is the result of analysing a real image.
// It exists so the dashboard, history and report layouts can be demonstrated
// before the Flask backend is connected.
import landscape from '../assets/demo-landscape.svg'
import portrait from '../assets/demo-portrait.svg'
import city from '../assets/demo-city.svg'
import still from '../assets/demo-still.svg'

const section = (status, summary, details = []) => ({ status, summary, details })

const make = (id, filename, date, classification, thumbnail, extra) => ({
  id,
  isDemo: true,
  createdAt: date,
  classification,
  generator: null,
  confidence: null,
  confidenceBasis: null,
  image: { filename, size: 1843200, format: 'JPEG', width: 1600, height: 1200, url: thumbnail },
  ...extra,
})

export const demoAnalyses = [
  make('DEMO-0006', 'sample-hills.jpg', '2026-12-03T10:42:00+05:30', 'AI_GENERATED', landscape, {
    generator: 'OpenAI',
    sections: {
      metadata: section('Supporting Evidence', 'Example: software tags are consistent with an AI tool.'),
      c2pa: section('Verified', 'Example: a signed manifest names the issuer and an AI creation action.', [
        { label: 'Issuer', value: 'Example issuer (demo)' },
        { label: 'Signature', value: 'Valid (demo value)' },
      ]),
      watermark: section('Not Supported', 'Example: no watermark verifier is configured.'),
      forensics: section('Weak Evidence', 'Example: minor texture irregularities. Not decisive on their own.'),
    },
    evidence: ['Example signed provenance record declaring AI creation.', 'Example software tag agrees with the manifest.'],
    explanation: 'This sample shows a report where a signed provenance record is the main basis for the result. The forensic signal is weak and is not relied on.',
  }),
  make('DEMO-0005', 'sample-portrait.jpg', '2026-12-02T16:05:00+05:30', 'CAMERA_ORIGIN_EVIDENCE', portrait, {
    sections: {
      metadata: section('Supporting Evidence', 'Example: camera make, model and exposure settings are present.'),
      c2pa: section('Not Detected', 'Example: no C2PA manifest found.'),
      watermark: section('Not Detected', 'Example: no supported watermark found. This alone proves nothing.'),
      forensics: section('Supporting Evidence', 'Example: noise pattern is consistent across the frame.'),
    },
    evidence: ['Example camera EXIF fields.', 'Example consistent sensor-like noise.'],
    explanation: 'This sample has positive camera-related evidence. EXIF data can be forged, so it is not proof that a person captured the scene or that it was never edited.',
  }),
  make('DEMO-0004', 'sample-skyline.jpg', '2026-12-01T09:18:00+05:30', 'INCONCLUSIVE', city, {
    sections: {
      metadata: section('Not Detected', 'Example: metadata has been stripped.'),
      c2pa: section('Not Detected', 'Example: no C2PA manifest found.'),
      watermark: section('Not Supported', 'Example: no watermark verifier is configured.'),
      forensics: section('Inconclusive', 'Example: heavy compression limits forensic analysis.'),
    },
    evidence: [],
    explanation: 'No positive evidence was found in either direction. The absence of AI markers does not show that the image is human-created.',
  }),
  make('DEMO-0003', 'sample-desk.jpg', '2026-11-29T18:50:00+05:30', 'MIXED_OR_EDITED', still, {
    sections: {
      metadata: section('Supporting Evidence', 'Example: editing software recorded after capture.'),
      c2pa: section('Not Detected', 'Example: no C2PA manifest found.'),
      watermark: section('Not Detected', 'Example: no supported watermark found.'),
      forensics: section('Supporting Evidence', 'Example: one region has a different compression history.'),
    },
    evidence: ['Example editing-software tag.', 'Example local compression inconsistency.'],
    explanation: 'This sample points to modification after capture. It does not say what was changed or why.',
  }),
  make('DEMO-0002', 'sample-valley.jpg', '2026-11-27T11:30:00+05:30', 'POSSIBLY_AI', landscape, {
    sections: {
      metadata: section('Not Detected', 'Example: no useful metadata.'),
      c2pa: section('Not Detected', 'Example: no C2PA manifest found.'),
      watermark: section('Not Supported', 'Example: no watermark verifier is configured.'),
      forensics: section('Weak Evidence', 'Example: frequency patterns sometimes seen in generated images.'),
    },
    evidence: ['Example weak forensic indicator.'],
    explanation: 'Only a weak indicator is available, so the result is "possibly AI" and no generator or confidence score is given.',
  }),
  make('DEMO-0001', 'sample-street.jpg', '2026-11-25T14:12:00+05:30', 'INCONCLUSIVE', city, {
    sections: {
      metadata: section('Inconclusive', 'Example: partial metadata only.'),
      c2pa: section('Error', 'Example: the manifest could not be read.'),
      watermark: section('Not Supported', 'Example: no watermark verifier is configured.'),
      forensics: section('Inconclusive', 'Example: image is too small for reliable analysis.'),
    },
    evidence: [],
    explanation: 'A check failed and the others were not informative, so no conclusion is drawn.',
  }),
]
