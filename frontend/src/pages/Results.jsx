import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { BadgeCheck, Download, FileSearch, Fingerprint, Printer, ScanSearch } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import EvidenceCard from '../components/EvidenceCard.jsx'
import DemoBanner from '../components/DemoBanner.jsx'
import { Thumbnail } from '../components/AnalysisCard.jsx'
import { EmptyState, ErrorState, LoadingState } from '../components/States.jsx'
import { getAnalysis } from '../services/api.js'
import { demoAnalyses } from '../data/mockData.js'
import { CLASSIFICATIONS, EVIDENCE_SECTIONS } from '../data/constants.js'
import { formatBytes, formatDate } from '../utils/format.js'
import { downloadReport } from '../utils/downloadReport.js'

const ICONS = { metadata: FileSearch, c2pa: BadgeCheck, watermark: Fingerprint, forensics: ScanSearch }

// A report comes from: the analysis just run, the demo data, or the backend.
function useAnalysis(id) {
  const passed = useLocation().state?.analysis
  const local = passed?.id === id ? passed : demoAnalyses.find((a) => a.id === id)
  const [remote, setRemote] = useState({ id: null, data: null, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!id || local) return
    const controller = new AbortController()
    setRemote({ id: null, data: null, error: null })
    getAnalysis(id, { signal: controller.signal })
      .then((data) => setRemote({ id, data, error: null }))
      .catch((error) => !controller.signal.aborted && setRemote({ id, data: null, error }))
    return () => controller.abort()
  }, [id, local, attempt])

  const current = remote.id === id ? remote : { data: null, error: null }
  return {
    analysis: local ?? current.data,
    error: local ? null : current.error,
    retry: () => setAttempt((n) => n + 1),
  }
}

export default function Results() {
  const { id } = useParams()
  const { analysis, error, retry } = useAnalysis(id)

  if (!id) {
    return (
      <EmptyState title="No report selected" message="Analyse an image or open a report from your history.">
        <Link to="/analyze" className="btn-primary">Analyse an Image</Link>
      </EmptyState>
    )
  }
  if (error) {
    return (
      <ErrorState title="Could not load this report" message={error.message} onRetry={retry}>
        <Link to="/history" className="btn-secondary">Back to history</Link>
      </ErrorState>
    )
  }
  if (!analysis) return <LoadingState label="Loading report…" />

  const { classification, generator, confidence, confidenceBasis, image, sections, evidence, explanation, isDemo } = analysis
  const result = CLASSIFICATIONS[classification]
  const facts = [
    ['File name', image.filename],
    ['Format', image.format ?? 'Unknown'],
    ['Size', formatBytes(image.size)],
    ['Dimensions', image.width && image.height ? `${image.width} × ${image.height} px` : 'Unknown'],
    ['Analysed', formatDate(analysis.createdAt)],
    ['Analysis ID', analysis.id],
  ]

  return (
    <article>
      <PageHeader title="Analysis Report" description={`True or AI · Analysis ID ${analysis.id}`}>
        <div className="flex flex-wrap gap-3 print:hidden">
          <button type="button" onClick={() => window.print()} className="btn-primary">
            <Printer className="size-4" /> Print / Save PDF
          </button>
          <button type="button" onClick={() => downloadReport(analysis)} className="btn-secondary">
            <Download className="size-4" /> Download JSON
          </button>
        </div>
      </PageHeader>

      {isDemo && <DemoBanner>This is a sample report to demonstrate the layout. No image was analysed.</DemoBanner>}

      <section className={`rounded-2xl border p-6 ${result.tone}`}>
        <p className="text-sm font-semibold">Final classification</p>
        <h2 className="mt-1 text-3xl font-bold text-inherit">{result.label}</h2>
        <p className="mt-1 font-mono text-xs">{classification}</p>
        <p className="mt-3 max-w-2xl">{result.summary}</p>
        <dl className="mt-5 grid gap-4 border-t border-current/20 pt-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm">Detected generator</dt>
            <dd className="font-semibold">{generator ?? 'Not identified'}</dd>
          </div>
          <div>
            <dt className="text-sm">Confidence</dt>
            <dd className="font-semibold">{confidence == null ? 'Not stated' : `${Math.round(confidence * 100)}%`}</dd>
            <dd className="text-sm">{confidenceBasis ?? 'No justified numeric confidence is available.'}</dd>
          </div>
        </dl>
      </section>

      <section className="card mt-6 flex flex-col gap-6 p-5 sm:flex-row">
        <Thumbnail src={image.url} alt={image.filename} className="h-44 w-full shrink-0 sm:w-60" />
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold">Image information</h2>
          <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
            {facts.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-muted">{label}</dt>
                <dd className="break-words font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-2 print:grid-cols-2">
        {EVIDENCE_SECTIONS.map(({ key, title }) => (
          <EvidenceCard key={key} title={title} icon={ICONS[key]} section={sections[key]} />
        ))}
      </div>

      <section className="card mt-6 p-6">
        <h2 className="text-lg font-semibold">Supporting evidence</h2>
        {evidence.length ? (
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm marker:text-leaf">
            {evidence.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted">No positive supporting evidence was reported.</p>
        )}
        <h2 className="mt-6 text-lg font-semibold">Explanation of the result</h2>
        <p className="mt-3 text-sm leading-relaxed">{explanation}</p>
        <p className="mt-5 rounded-xl bg-page p-4 text-sm text-muted">
          A check that finds nothing is not evidence that a person created the image.
          Treat this report as one input to your own judgement.
        </p>
      </section>
    </article>
  )
}
