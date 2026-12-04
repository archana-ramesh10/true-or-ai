import { useCallback, useEffect, useState } from 'react'
import { getHistory } from '../services/api.js'
import { demoAnalyses } from '../data/mockData.js'

// Loads history from the backend. Demo data is used ONLY when the backend cannot
// be reached; server errors and empty history are shown as they are.
export function useHistory() {
  const [state, setState] = useState({ status: 'loading', items: [], isDemo: false, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState({ status: 'loading', items: [], isDemo: false, error: null })
    getHistory({ signal: controller.signal })
      .then((items) => setState({ status: 'ready', items, isDemo: false, error: null }))
      .catch((error) => {
        if (controller.signal.aborted) return
        if (error.offline) setState({ status: 'ready', items: demoAnalyses, isDemo: true, error: null })
        else setState({ status: 'error', items: [], isDemo: false, error: error.message })
      })
    return () => controller.abort()
  }, [attempt])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])
  return { ...state, reload }
}
