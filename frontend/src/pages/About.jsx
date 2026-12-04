import { ArrowDown } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { SITE } from '../data/siteInfo.js'

const OBJECTIVES = [
  'Accept images safely and validate them before analysis.',
  'Extract and interpret image metadata.',
  'Verify C2PA Content Credentials and their signatures.',
  'Check digital watermarks where a verification method is available.',
  'Apply image forensic techniques as supporting evidence.',
  'Identify the generator only when evidence supports it.',
  'Present an explainable result that states uncertainty.',
]

const METHOD = [
  ['Input validation', 'Check file type, size and integrity.'],
  ['Provenance first', 'Read C2PA manifests and validate signatures, the strongest evidence when present.'],
  ['Watermark checks', 'Query supported watermark verifiers and record unsupported ones as such.'],
  ['Metadata analysis', 'Inspect EXIF, XMP and IPTC fields, remembering they can be edited.'],
  ['Forensic analysis', 'Examine noise, compression and frequency patterns.'],
  ['Evidence fusion', 'Combine findings with rules that rank signed evidence above weak signals and report conflicts.'],
  ['Reporting', 'Return a category, the supporting evidence and an explanation.'],
]

const ARCHITECTURE = [
  ['Presentation layer', 'React single-page application (this frontend)'],
  ['API layer', 'Flask REST endpoints: /api/analyze, /api/history, /api/analysis/:id'],
  ['Analysis layer', 'Metadata, C2PA, watermark and forensic modules, then evidence fusion'],
  ['Storage layer', 'Database for reports and file storage for images'],
]

const TECH = {
  Frontend: ['React', 'Vite', 'JavaScript (JSX)', 'Tailwind CSS', 'React Router', 'Axios', 'Lucide', 'Recharts'],
  'Backend (planned)': ['Python', 'Flask', 'Image processing libraries', 'C2PA tooling', 'Database'],
}

function Section({ title, children }) {
  return (
    <section className="card mb-5 p-6 sm:p-8">
      <h2 className="mb-4 text-xl font-bold">{title}</h2>
      {children}
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHeader title="About the Project" description={SITE.tagline} />

      <Section title="Introduction">
        <p className="leading-relaxed">
          True or AI is a web-based system that analyses digital images for evidence of their origin:
          AI-generated, captured with a camera, edited, or unknown. It combines several evidence sources
          and explains its findings instead of only showing a label.
        </p>
      </Section>

      <Section title="Problem statement">
        <p className="leading-relaxed">
          AI image generators can produce pictures that people cannot reliably tell apart from photographs.
          This affects trust in news, social media, academic work and records. Single-score detectors are
          often unexplained and can be confidently wrong. Users need a tool that shows what evidence exists
          and how strong it is.
        </p>
      </Section>

      <Section title="Objectives">
        <ul className="list-disc space-y-2 pl-5 marker:text-leaf">
          {OBJECTIVES.map((o) => <li key={o}>{o}</li>)}
        </ul>
      </Section>

      <Section title="Proposed methodology">
        <ol className="space-y-4">
          {METHOD.map(([title, text], i) => (
            <li key={title} className="flex gap-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold text-forest">{i + 1}</span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="System architecture">
        <div className="mx-auto max-w-xl">
          {ARCHITECTURE.map(([layer, text], i) => (
            <div key={layer}>
              {i > 0 && <ArrowDown className="mx-auto my-2 size-5 text-leaf" aria-hidden="true" />}
              <div className="rounded-xl border border-sage bg-page p-4 text-center">
                <h3 className="font-semibold">{layer}</h3>
                <p className="text-sm text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Technologies used">
        {Object.entries(TECH).map(([group, list]) => (
          <div key={group} className="mb-4 last:mb-0">
            <h3 className="mb-2 text-sm font-semibold">{group}</h3>
            <ul className="flex flex-wrap gap-2">
              {list.map((t) => <li key={t} className="rounded-lg bg-mint px-3 py-1 text-sm font-medium text-forest">{t}</li>)}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Limitations">
        <ul className="list-disc space-y-2 pl-5 marker:text-leaf">
          <li>Evidence can be removed, forged or damaged by editing and re-sharing.</li>
          <li>Watermark checks depend on what each provider makes available.</li>
          <li>Forensic methods can give false positives and false negatives, especially on compressed images.</li>
          <li>New generators may not be recognised.</li>
          <li>The analysis backend is developed separately; the frontend performs no detection itself.</li>
        </ul>
      </Section>

      <Section title="Future scope">
        <ul className="list-disc space-y-2 pl-5 marker:text-leaf">
          <li>Evaluate forensic models on a labelled dataset and publish accuracy and error rates.</li>
          <li>Add video and audio analysis.</li>
          <li>Batch analysis, user accounts and a browser extension.</li>
          <li>Integrate further provenance verifiers as providers release them.</li>
        </ul>
      </Section>
    </>
  )
}
