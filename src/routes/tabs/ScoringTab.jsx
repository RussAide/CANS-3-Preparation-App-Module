import { useParams } from 'react-router-dom'
import { useApp } from '../../store/context'
import { useState } from 'react'
import { downloadText } from '../../utils/save'

export default function ScoringTab(){
  const { id } = useParams()
  const { isLocked, caseData, upsertCaseData, importScores } = useApp()
  const locked = isLocked(id)

  const [csv, setCsv] = useState('Domain,Item,Score,Rationale\nLife Functioning,Family,2,Disrupted placements')

  function onImport(){ importScores(id, csv) }
  const rows = caseData[id]?.scoring || []

  function setScore(i, key, val){
    const copy = rows.slice()
    copy[i] = { ...copy[i], [key]: val }
    upsertCaseData(id, { scoring: copy })
  }

  function finalize(){
    upsertCaseData(id, { scoringFinal: new Date().toISOString() })
    alert('Final CANS marked. You can still export before QA lock.')
  }

  function exportSummary(){
    const lines = rows.map(r => `${r.domain}, ${r.item}, ${r.score}, ${r.rationale}`).join('\n')
    const text = `CANS SUMMARY — ${id}\n\n${lines}`
    downloadText(`${id}_CANS_Summary.txt`, text)
  }

  return (
    <div className="grid">
      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>Import from EIA / CSV</h3>
        <textarea className="input" rows={8} value={csv} onChange={e=>setCsv(e.target.value)} disabled={locked}/>
        <button className="btn" onClick={onImport} disabled={locked}>Import</button>
      </section>

      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>Scores</h3>
        <div className="small">LPHA/Supervisor can override any field</div>
        <div style={{maxHeight:240, overflow:'auto', marginTop:8}}>
          <table className="table">
            <thead><tr><th>Domain</th><th>Item</th><th>Score</th><th>Rationale</th></tr></thead>
            <tbody>
              {rows.map((r,i)=>(
                <tr key={i}>
                  <td>{r.domain}</td>
                  <td>{r.item}</td>
                  <td><input className="input" value={r.score} onChange={e=>setScore(i,'score',e.target.value)} disabled={locked}/></td>
                  <td><input className="input" value={r.rationale} onChange={e=>setScore(i,'rationale',e.target.value)} disabled={locked}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <button className="btn" onClick={finalize} disabled={locked}>Mark Final CANS</button>
          <button className="btn secondary" onClick={exportSummary}>Download Summary</button>
        </div>
      </section>
    </div>
  )
}
