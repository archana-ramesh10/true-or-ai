import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import AnalysisCard from '../components/AnalysisCard.jsx'
import DemoBanner from '../components/DemoBanner.jsx'
import { EmptyState, ErrorState, LoadingState } from '../components/States.jsx'
import { useHistory } from '../hooks/useHistory.js'
import { CLASSIFICATIONS } from '../data/constants.js'

const field = 'rounded-xl border border-line bg-white px-3 py-2.5 text-sm'

export default function History() {
  const { status, items, isDemo, error, reload } = useHistory()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('ALL')
  const [order, setOrder] = useState('newest')

  const needle = query.trim().toLowerCase()
  const visible = items
    .filter((a) => category === 'ALL' || a.classification === category)
    .filter((a) => `${a.id} ${a.image.filename}`.toLowerCase().includes(needle))
    .sort((a, b) => (new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0)) * (order === 'newest' ? 1 : -1))

  const clear = () => { setQuery(''); setCategory('ALL') }

  return (
    <>
      <PageHeader title="Analysis History" description="Search and reopen previous reports." />
      {status === 'loading' && <LoadingState label="Loading history…" />}
      {status === 'error' && <ErrorState title="Could not load history" message={error} onRetry={reload} />}
      {status === 'ready' && (
        <>
          {isDemo && (
            <DemoBanner>
              The backend is not connected. These entries are examples only.
              <button type="button" onClick={reload} className="ml-2 font-semibold underline">Retry connection</button>
            </DemoBanner>
          )}
          {items.length === 0 ? (
            <EmptyState title="No analyses yet" message="Reports will appear here after you analyse an image.">
              <Link to="/analyze" className="btn-primary">Analyse an Image</Link>
            </EmptyState>
          ) : (
            <>
              <div className="mb-4 flex flex-col gap-3 sm:flex-row">
                <label className="relative flex-1">
                  <span className="sr-only">Search by file name or analysis ID</span>
                  <Search className="pointer-events-none absolute left-3 top-3 size-4 text-muted" />
                  <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search file name or ID" className={`${field} w-full pl-9`} />
                </label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className={field} aria-label="Filter by classification">
                  <option value="ALL">All classifications</option>
                  {Object.entries(CLASSIFICATIONS).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
                </select>
                <select value={order} onChange={(e) => setOrder(e.target.value)} className={field} aria-label="Sort order">
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </div>
              <p className="mb-3 text-sm text-muted" aria-live="polite">
                Showing {visible.length} of {items.length}
              </p>
              {visible.length ? (
                <div className="space-y-3">
                  {visible.map((item) => <AnalysisCard key={item.id} analysis={item} />)}
                </div>
              ) : (
                <EmptyState title="No matching reports" message="Try a different search or filter.">
                  <button type="button" onClick={clear} className="btn-secondary">Clear filters</button>
                </EmptyState>
              )}
            </>
          )}
        </>
      )}
    </>
  )
}
