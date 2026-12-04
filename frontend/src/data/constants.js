export const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp']
export const ACCEPTED_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp']
export const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10 MB

export const CLASSIFICATIONS = {
  AI_GENERATED: {
    label: 'AI-generated',
    summary: 'Evidence indicates this image was produced by an AI system.',
    tone: 'bg-[#F3E8F5] text-[#6B3A75] border-[#E0CBE4]',
  },
  CAMERA_ORIGIN_EVIDENCE: {
    label: 'Camera-origin evidence',
    summary: 'Evidence links this image to a camera. This does not rule out later editing.',
    tone: 'bg-mint text-forest border-sage',
  },
  POSSIBLY_AI: {
    label: 'Possibly AI',
    summary: 'Some signals point to AI generation, but they are not conclusive.',
    tone: 'bg-[#FDF1DC] text-[#7A5410] border-[#F0DCB0]',
  },
  MIXED_OR_EDITED: {
    label: 'Mixed or edited',
    summary: 'Evidence suggests the image was modified or combines several sources.',
    tone: 'bg-[#E5EEF8] text-[#2F5278] border-[#C9DAEE]',
  },
  INCONCLUSIVE: {
    label: 'Inconclusive',
    summary: 'The available evidence is not enough to determine the origin.',
    tone: 'bg-[#EEF0EE] text-[#4F5A52] border-[#DADFDA]',
  },
}

export const EVIDENCE_STATUSES = [
  'Verified',
  'Supporting Evidence',
  'Weak Evidence',
  'Not Detected',
  'Not Supported',
  'Inconclusive',
  'Error',
]

export const EVIDENCE_SECTIONS = [
  { key: 'metadata', title: 'Metadata findings' },
  { key: 'c2pa', title: 'C2PA verification' },
  { key: 'watermark', title: 'Watermark verification' },
  { key: 'forensics', title: 'Forensic analysis' },
]
