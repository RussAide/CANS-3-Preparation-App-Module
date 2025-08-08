import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import './styles.css'
import { useAppState } from './store'

function ApiBridge(){
  const api = useAppState()
  useEffect(()=>{ window.appApi = api }, [api])
  return null
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
      <ApiBridge />
    </HashRouter>
  </React.StrictMode>,
)
