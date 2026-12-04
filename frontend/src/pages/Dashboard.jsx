import { lazy, Suspense, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bot, Camera, CircleHelp, Images } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import AnalysisCard from '../components/AnalysisCard.jsx'
import ImageUploader from '../components/ImageUploader.jsx'
import DemoBanner from '../components/DemoBanner.jsx'
import { EmptyState, ErrorState, LoadingState } from '../components/States.jsx'
import { useHistory } from '../hooks/useHistory.js'

// Loaded only when needed, because the chart library is large.
const ClassificationChart = lazy(() => import('../components/ClassificationChart.jsx'))

export default function Dashboard() {
  const { status, items, isDemo, error, reload } = useHistory()
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate()

  const count = (key) => items.filter((item) => item.classification === key).length
  const stats = [
    { label: 'Total images analysed', value: items.length, icon: Images },
    { label: 'AI-generated identified', value: count('AI_GENERATED'), icon: Bot },
    { label: 'Camera-origin evidence', value: count('CAMERA_ORIGIN_EVIDENCE'), icon: Camera },
    { label: 'Inconclusive analyses', value: count('INCONCLUSIVE'), icon: CircleHelp },
  ]
  const recent = [...items].sort((a, b) => new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0)).slice(0, 4)

  // The chosen file is handed to the Analyse page.
  const choose = (value) => {
    setSelected(value)
    if (value) navigate('/analyze', { state: { selected: value } })
  }

  return (
    <>
      <PageHeader title="Dashboard" description="An overview of your image analyses." />

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">Quick analysis</h2>
        <ImageUploader value={selected} onChange={choose} />
      </section>

      {status === 'loading' && <LoadingState label="Loading statistics…" />}
      {status === 'error' && <ErrorState title="Could not load statistics" message={error} onRetry={reload} />}
      {status === 'ready' && (
        <>
          {isDemo && (
            <DemoBanner>
              The backend is not connected, so the numbers and activity below are made-up examples.
              <button type="button" onClick={reload} className="ml-2 font-semibold underline">Retry connection</button>
            </DemoBanner>
          )}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => <StatCard key={stat.label} {...stat} isDemo={isDemo} />)}
          </div>

          {items.length === 0 ? (
            <div className="mt-8">
              <EmptyState title="No analyses yet" message="Upload an image above to create your first report." />
            </div>
          ) : (
            <>
              <section className="card mt-8 p-5">
                <h2 className="mb-3 text-lg font-semibold">Results by category {isDemo && <span className="text-sm text-muted">(DEMO DATA)</span>}</h2>
                <Suspense fallback={<div className="h-64" />}>
                  <ClassificationChart items={items} />
                </Suspense>
              </section>
              <section className="mt-8">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Recent activity {isDemo && <span className="text-sm text-muted">(DEMO DATA)</span>}</h2>
                  <Link to="/history" className="text-sm font-semibold text-forest hover:underline">View all</Link>
                </div>
                <div className="space-y-3">
                  {recent.map((item) => <AnalysisCard key={item.id} analysis={item} />)}
                </div>
              </section>
            </>
          )}
        </>
      )}
    </>
  )
}
