import { useEffect, useMemo, useState } from 'react'

const TTL_MS = 30 * 24 * 60 * 60 * 1000
const KEY = 'adolbi_care_cans_app_v3_1_1'

function loadPersisted(){
  try {
    const raw = localStorage.getItem(KEY)
    if(!raw) return {}
    const obj = JSON.parse(raw)
    const now = Date.now()
    for(const k of Object.keys(obj)){
      if(!obj[k] || !obj[k]._ts || now - obj[k]._ts > TTL_MS){
        delete obj[k]
      }
    }
    return obj
  } catch { return {} }
}
function savePersisted(state){
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch {}
}

export function useAppState(){
  const seedCases = [
    { id:'MF-001', name:'Michael Frame', dob:'2010-08-15', stage:'Scoring', reassessmentDue:'2025-11-10', risk:['Aggression','Trauma'], owner:'LPHA', updated:'2025-08-08' },
    { id:'MG-002', name:'Maria Gomez', dob:'2011-05-02', stage:'Interviews', reassessmentDue:'2025-10-01', risk:['Self-Injury'], owner:'QMHP', updated:'2025-08-06' },
  ]
  const [cases, setCases] = useState(seedCases)
  const [caseData, setCaseData] = useState(loadPersisted())
  const [sharepoint, setSharepoint] = useState({})
  const [roles] = useState(['QMHP','LPHA','Supervisor'])

  useEffect(()=>{
    const stamped = {}
    for(const [k,v] of Object.entries(caseData)){
      stamped[k] = { ...v, _ts: Date.now() }
    }
    savePersisted(stamped)
  }, [caseData])

  function upsertCaseData(caseId, patch){
    setCaseData(prev => ({ ...prev, [caseId]: { ...(prev[caseId]||{}), ...patch } }))
  }
  function setSharePointLink(caseId, url){
    setSharepoint(prev => ({ ...prev, [caseId]: url }))
  }

  function addCase(obj){
    setCases(prev => [{...obj, updated:new Date().toISOString().slice(0,10)}, ...prev])
  }
  function removeCase(id){
    setCases(prev => prev.filter(c => c.id !== id))
  }

  function approveLock(caseId, approverName, role){
    const stamp = new Date().toISOString()
    upsertCaseData(caseId, { approved: true, approverName, role, approvedAt: stamp })
  }
  function unlock(caseId, role){
    if(role === 'LPHA' || role === 'Supervisor'){
      upsertCaseData(caseId, { approved: false })
    }
  }
  function isLocked(caseId){ return !!(caseData[caseId] && caseData[caseId].approved) }

  function saveDoc(caseId, doc){
    const docs = (caseData[caseId]?.docs || [])
    const withId = { ...doc, id: doc.id || ('DOC-' + (docs.length+1)) }
    upsertCaseData(caseId, { docs: [withId, ...docs] })
  }

  function importScores(caseId, text){
    const lines = (text||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
    const rows = []
    for (const line of lines){
      const parts = line.split(',').map(s=>s.trim())
      if(parts.length >= 4){
        rows.push({ domain:parts[0], item:parts[1], score:parts[2], rationale:parts.slice(3).join(', ') })
      }
    }
    const prev = caseData[caseId]?.scoring || []
    upsertCaseData(caseId, { scoring: [...rows, ...prev] })
  }

  const api = useMemo(() => ({
    cases, setCases, addCase, removeCase, roles,
    caseData, upsertCaseData,
    sharepoint, setSharePointLink,
    approveLock, unlock, isLocked,
    saveDoc, importScores
  }), [cases, caseData, sharepoint])

  return api
}
