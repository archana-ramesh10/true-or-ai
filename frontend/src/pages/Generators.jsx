import { ExternalLink } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { CHECKED_ON, GENERATORS } from '../data/generators.js'

export default function Generators() {
  return (
    <>
      <PageHeader
        title="AI Generators"
        description="How images from common generators can be checked, and where those checks fail."
      />
      <p className="mb-6 rounded-xl border border-sage bg-mint/60 p-4 text-sm">
        Information checked in {CHECKED_ON} and may change. Listing a provider does not mean True or AI
        can verify its images: that depends on what the backend implements. Not every provider offers a
        public verification API.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        {GENERATORS.map((g) => (
          <article key={g.name} className="card flex flex-col p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-mint text-lg font-bold text-forest" aria-hidden="true">
                {g.short[0]}
              </span>
              <h2 className="text-lg font-semibold">{g.name}</h2>
            </div>
            <h3 className="mt-5 text-sm font-semibold">Provenance signals</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {g.methods.map((m) => <li key={m} className="rounded-lg bg-page px-2.5 py-1 text-xs font-medium">{m}</li>)}
            </ul>
            <h3 className="mt-4 text-sm font-semibold">How it can be verified</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{g.access}</p>
            <h3 className="mt-4 text-sm font-semibold">Limitations</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{g.limits}</p>
            <a href={g.link} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-forest hover:underline">
              Provider information <ExternalLink className="size-3.5" />
            </a>
          </article>
        ))}
      </div>
    </>
  )
}
