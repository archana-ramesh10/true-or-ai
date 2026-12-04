import { AlertCircle, Loader2 } from 'lucide-react'
import EmptyIllustration from './illustrations/EmptyIllustration.jsx'

export function LoadingState({ label = 'Loading…' }) {
  return (
    <div role="status" className="card flex flex-col items-center gap-3 p-12 text-muted">
      <Loader2 className="size-8 animate-spin text-leaf" />
      <p>{label}</p>
    </div>
  )
}

export function ErrorState({ title = 'Something went wrong', message, onRetry, children }) {
  return (
    <div role="alert" className="card flex flex-col items-center gap-3 p-10 text-center">
      <AlertCircle className="size-9 text-[#A14B3B]" />
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="max-w-md text-sm text-muted">{message}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        {onRetry && <button type="button" onClick={onRetry} className="btn-primary">Try again</button>}
        {children}
      </div>
    </div>
  )
}

export function EmptyState({ title, message, children }) {
  return (
    <div className="card flex flex-col items-center gap-3 p-10 text-center">
      <EmptyIllustration className="w-40" />
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="max-w-md text-sm text-muted">{message}</p>
      {children}
    </div>
  )
}
