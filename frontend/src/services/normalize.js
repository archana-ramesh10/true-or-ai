// Converts backend JSON into the shape the UI uses. Missing or unknown values
// become "Inconclusive" or empty: the frontend never invents a finding.
import { CLASSIFICATIONS, EVIDENCE_SECTIONS, EVIDENCE_STATUSES } from '../data/constants.js'

const toKey = (value) => String(value ?? '').toLowerCase().replace(/[^a-z]/g, '')

function normalizeStatus(value) {
  return EVIDENCE_STATUSES.find((s) => toKey(s) === toKey(value)) ?? 'Inconclusive'
}

function normalizeSection(raw) {
  if (!raw) return { status: 'Inconclusive', summary: 'The server returned no information for this check.', details: [] }
  const details = Array.isArray(raw.details) ? raw.details : []
  return {
    status: normalizeStatus(raw.status),
    summary: raw.summary ?? '',
    details: details
      .filter((d) => d && d.label != null)
      .map((d) => ({ label: String(d.label), value: String(d.value ?? '—') })),
  }
}

function resolveUrl(url, baseUrl) {
  if (!url) return null
  try {
    const resolved = new URL(url, baseUrl)
    return ['http:', 'https:'].includes(resolved.protocol) ? resolved.href : null
  } catch {
    return null
  }
}

export function normalizeAnalysis(raw, baseUrl) {
  if (!raw || typeof raw !== 'object' || !raw.id) {
    throw new Error('The server response is not a valid analysis (missing "id").')
  }
  const classification = Object.hasOwn(CLASSIFICATIONS, raw.classification) ? raw.classification : 'INCONCLUSIVE'
  const image = raw.image ?? {}

  // Confidence is shown only with a written basis, and never for inconclusive results.
  const hasConfidence =
    typeof raw.confidence === 'number' && raw.confidence >= 0 && raw.confidence <= 1 &&
    Boolean(raw.confidence_basis) && classification !== 'INCONCLUSIVE'

  return {
    id: String(raw.id),
    isDemo: false,
    createdAt: raw.created_at ?? null,
    classification,
    generator: classification === 'INCONCLUSIVE' ? null : raw.generator ?? null,
    confidence: hasConfidence ? raw.confidence : null,
    confidenceBasis: hasConfidence ? raw.confidence_basis : null,
    image: {
      filename: image.filename ?? 'Unnamed image',
      size: image.size ?? null,
      format: image.format ?? null,
      width: image.width ?? null,
      height: image.height ?? null,
      url: resolveUrl(image.url, baseUrl),
    },
    sections: Object.fromEntries(
      EVIDENCE_SECTIONS.map(({ key }) => [key, normalizeSection(raw[key])]),
    ),
    evidence: Array.isArray(raw.supporting_evidence) ? raw.supporting_evidence.map(String) : [],
    explanation: raw.explanation ?? 'The server did not provide an explanation.',
  }
}
