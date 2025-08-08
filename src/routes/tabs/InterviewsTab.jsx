import { useParams } from 'react-router-dom'
import { useApp } from '../../store/context'
import { useState } from 'react'
import { downloadText } from '../../utils/save'

const CHEATS = {
  youth: `EMOTIONAL TRIGGERS & REACTIONS
- What upsets or bothers you during the day?
- What do you usually do when you get frustrated?

COPING & SAFETY
- Who do you feel safe with when you're upset?
- What helps you calm down (music, drawing, walk)?

SLEEP
- How has your sleep been lately?`,
  caregiver: `BEHAVIORAL OBSERVATIONS
- What concerns have you observed since arrival?
- Any episodes of aggression or self-injury?

ROUTINE & TRIGGERS
- What situations escalate behavior?
- What de-escalation works?`,
  external: `STRUCTURED SETTINGS (SCHOOL/BCBA)
- Aggression, impulse control issues?
- Plans or supports implemented?

ACADEMIC/SOCIAL
- Attention, social skills, directions?`
}

export default function InterviewsTab(){
  const { id } = useParams()
  const { isLocked, saveDoc } = useApp()
  const locked = isLocked(id)

  const [who, setWho] = useState('youth')
  const [notes, setNotes] = useState('')

  function copyCheat(){ navigator.clipboard.writeText(CHEATS[who]) }
  function genPrompt(){
    const p = `Using the interview notes below, generate a structured collateral interview report with sections for Summary, Observations, Risks, and Recommendations.\n\nNOTES:\n${notes}`
    navigator.clipboard.writeText(p)
    alert('Prompt copied. Paste into EIA, then paste result below to save.')
  }

  const [report, setReport] = useState('')
  function saveReport(){
    saveDoc(id, { type:'interview', who, body:report, ts:new Date().toISOString() })
    alert('Interview report saved in app (non‑PHI).')
  }
  function dlReport(){
    downloadText(`${id}_interview_${who}.txt`, report)
  }

  return (
    <div className="grid">
      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>Cheat Sheet</h3>
        <select className="input" value={who} onChange={e=>setWho(e.target.value)}>
          <option value="youth">Youth</option>
          <option value="caregiver">Caregiver / Staff</option>
          <option value="external">External (School / BCBA)</option>
        </select>
        <pre style={{marginTop:8}}>{CHEATS[who]}</pre>
        <div style={{display:'flex', gap:8}}>
          <button className="btn" onClick={copyCheat}>Copy Script</button>
          <button className="btn secondary" onClick={genPrompt}>Generate EIA Prompt</button>
        </div>
      </section>

      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>Live Notes</h3>
        <textarea className="input" rows={12} value={notes} onChange={e=>setNotes(e.target.value)} disabled={locked}/>
      </section>

      <section className="card" style={{gridColumn:'span 12'}}>
        <h3>Interview Report (paste EIA output)</h3>
        <textarea className="input" rows={10} value={report} onChange={e=>setReport(e.target.value)} disabled={locked}/>
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <button className="btn" onClick={saveReport} disabled={locked}>Save</button>
          <button className="btn secondary" onClick={dlReport}>Download TXT</button>
        </div>
      </section>
    </div>
  )
}
