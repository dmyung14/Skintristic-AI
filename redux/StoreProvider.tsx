'use client'

import { useEffect, useRef } from 'react'
import { Provider } from 'react-redux'
import { makeStore, AppStore, ANALYSIS_STORAGE_KEY } from './store'
import { restoreAnalysis } from './slices/analysisSlice'

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null)
  if (!storeRef.current) {
    storeRef.current = makeStore()
  }

  useEffect(() => {
    try {
      const saved = localStorage.getItem(ANALYSIS_STORAGE_KEY)
      if (saved) {
        storeRef.current!.dispatch(restoreAnalysis(JSON.parse(saved)))
      }
    } catch {
      // ignore corrupt/unavailable localStorage
    }
  }, [])

  return <Provider store={storeRef.current}>{children}</Provider>
}
