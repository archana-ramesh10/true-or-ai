import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Loader2, ScanSearch } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import ImageUploader from '../components/ImageUploader.jsx'
import { ErrorState } from '../components/States.jsx'
import { analyzeImage } from '../services/api.js'
import { makeThumbnail } from '../utils/validateImage.js'

export default function Analyze() {
  const location = useLocation()
  const navigate = useNavigate()
  const [selected, setSelected] = useState(location.state?.selected ?? null)
  const [phase, setPhase] = useState('idle') // idle | uploading | processing | error
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState(null)
  const controllerRef = useRef(null)
  const busy = phase === 'uploading' || phase === 'processing'

  useEffect(() => () => controllerRef.current?.abort(), [])

  const change = (value) => {
    setSelected(value)
    setPhase('idle')
    setError(null)
  }

  async function analyse() {
    const controller = new AbortController()
    controllerRef.current = controller
    setPhase('uploading')
    setProgress(0)
    setError(null)
    try {
      const result = await analyzeImage(selected.file, {
        signal: controller.signal,
        onProgress: (percent) => {
          setProgress(percent)
          if (percent >= 100) setPhase('processing')
        },
      })
      const preview = result.image.url ?? (await makeThumbnail(selected.file))
      if (controller.signal.aborted) return
      const analysis = { ...result, image: { ...result.image, url: preview } }
      navigate(`/results/${encodeURIComponent(analysis.id)}`, { state: { analysis } })
    } catch (err) {
      if (controller.signal.aborted) return
      setError(err)
      setPhase('error')
    }
  }

  const cancel = () => {
    controllerRef.current?.abort()
    setPhase('idle')
  }

  return (
    <>
      <PageHeader title="Analyse an Image" description="Upload the original file where possible. Screenshots and re-saved copies often lose evidence." />
      <ImageUploader value={selected} onChange={change} disabled={busy} />

      {busy ? (
        <div role="status" className="card mt-6 p-6">
          <p className="flex items-center gap-3 font-semibold text-forest">
            <Loader2 className="size-5 animate-spin" />
            {phase === 'uploading' ? `Uploading… ${progress}%` : 'Processing on the server…'}
          </p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-mint">
            <div
              className={`h-full bg-leaf transition-all ${phase === 'processing' ? 'animate-pulse' : ''}`}
              style={{ width: `${phase === 'processing' ? 100 : progress}%` }}
            />
          </div>
          <button type="button" onClick={cancel} className="btn-secondary mt-5">Cancel</button>
        </div>
      ) : (
        <div className="mt-6 flex justify-end">
          <button type="button" onClick={analyse} disabled={!selected} className="btn-primary w-full px-8 py-3 sm:w-auto">
            <ScanSearch className="size-5" /> Analyse Image
          </button>
        </div>
      )}

      {phase === 'error' && (
        <div className="mt-6">
          <ErrorState
            title="Analysis could not be completed"
            message={error.offline ? `${error.message} Start the Flask server and try again. No result has been generated.` : error.message}
            onRetry={analyse}
          >
            {error.offline && <Link to="/results/DEMO-0006" className="btn-secondary">View a sample report (demo)</Link>}
          </ErrorState>
        </div>
      )}
    </>
  )
}
