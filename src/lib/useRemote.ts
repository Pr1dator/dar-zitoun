import { useCallback, useEffect, useRef, useState } from 'react'

type RemoteState<T> = {
  status: 'loading' | 'ready' | 'error'
  items: T[]
}

/** Small fetch-state helper: loading, ready, error and a retry. */
export function useRemote<T>(loader: () => Promise<T[]>) {
  const [state, setState] = useState<RemoteState<T>>({ status: 'loading', items: [] })
  const [attempt, setAttempt] = useState(0)
  const loaderRef = useRef(loader)
  loaderRef.current = loader

  useEffect(() => {
    let cancelled = false
    setState((current) => ({ ...current, status: 'loading' }))

    loaderRef
      .current()
      .then((items) => {
        if (!cancelled) setState({ status: 'ready', items })
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error', items: [] })
      })

    return () => {
      cancelled = true
    }
  }, [attempt])

  const retry = useCallback(() => setAttempt((value) => value + 1), [])

  return { ...state, retry }
}
