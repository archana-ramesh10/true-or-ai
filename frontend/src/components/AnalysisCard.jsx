import { Link } from 'react-router-dom'
import { ArrowRight, ImageOff } from 'lucide-react'
import StatusBadge from './StatusBadge.jsx'
import { formatDate } from '../utils/format.js'

export function Thumbnail({ src, alt, className }) {
  return src ? (
    <img src={src} alt={alt} loading="lazy" className={`rounded-xl border border-line object-cover ${className}`} />
  ) : (
    <span className={`flex items-center justify-center rounded-xl bg-mint text-forest ${className}`}>
      <ImageOff className="size-5" aria-label="No preview" />
    </span>
  )
}

export default function AnalysisCard({ analysis }) {
  const { id, image, createdAt, classification, isDemo } = analysis
  return (
    <article className="card flex flex-wrap items-center gap-4 p-4">
      <Thumbnail src={image.url} alt={image.filename} className="size-16 shrink-0" />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold">{image.filename}</h3>
        <p className="text-xs text-muted">{formatDate(createdAt)}</p>
        <p className="truncate font-mono text-xs text-muted">{id}{isDemo && ' · demo'}</p>
      </div>
      <div className="flex w-full items-center justify-between gap-4 sm:w-auto">
        <StatusBadge classification={classification} />
        <Link to={`/results/${encodeURIComponent(id)}`} className="inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline">
          View report <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  )
}
