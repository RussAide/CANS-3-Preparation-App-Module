import React from 'react'
import { AppCtx } from './context'
import { useAppState } from './index.js'

export function AppProvider({ children }){
  const api = useAppState()
  return <AppCtx.Provider value={api}>{children}</AppCtx.Provider>
}
