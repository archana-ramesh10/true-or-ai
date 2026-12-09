
import { useCallback, useEffect, useState } from 'react'
import { getHistory } from '../services/api.js'

// Loads only genuine analysis records from the Flask backend.
export function useHistory() {
  const [state, setState] = useState({
    status: 'loading',
    items: [],
    isDemo: false,
    error: null,
  })

  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    setState({
      status: 'loading',
      items: [],
      isDemo: false,
      error: null,
    })

    getHistory({ signal: controller.signal })
      .then((items) => {
        if (!controller.signal.aborted) {
          setState({
            status: 'ready',
            items,
            isDemo: false,
            error: null,
          })
        }
      })
      .catch((error) => {
        if (controller.signal.aborted) return

        setState({
          status: 'error',
          items: [],
          isDemo: false,
          error: error.message,
        })
      })

    return () => controller.abort()
  }, [attempt])

  const reload = useCallback(() => {
    setAttempt((previous) => previous + 1)
  }, [])

  return {
    ...state,
    reload,
  }
}
