import { useParams } from 'react-router-dom'
import { useApp } from '../../store/context'
import { useMemo, useState } from 'react'
import { downloadText } from '../../utils/save'

export default function TRRTab(){
  const { id } = useParams()
  const { caseData, upsertCaseData, isLocked } = useApp()
  const locked = isLocked(id)
  const scores = caseData[id]?.scoring || []

  const trrPrompt = useMemo(()=>{
    const rows = scores.map(r => `- ${r.domain} / ${r.item}: ${r.score} (${r.rationale||''})`).join('\n')
    return `Act as a TRR child guidelines engine. Using CANS scores below, recommend a Level of Care (LOC) and a service array that follows TRR.\n\nCANS SCORES:\n${rows}\n\nReturn sections: LOC, Rationale, Services (MHRS Skills, PSR, MHTCM, Psychiatry, Crisis Planning).`
  }, [scores])

  const [trrText, setTrrText] = useState(caseData[id]?.trrText || '')

  function copyPrompt(){
    navigator.clipboard.writeText(trrPrompt)
    alert('TRR prompt copied. Paste into EIA, then paste result below to save.')
  }
  function accept(){
    upsertCaseData(id, { trrText })
    alert('TRR recommendation saved.')
  }
  function dl(){
    downloadText(`${id}_TRR.txt`, trrText)
  }

  return (
    <div className="grid">
      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>TRR Prompt (EIA‑driven)</h3>
        <pre>{trrPrompt}</pre>
        <button className="btn" onClick={copyPrompt}>Copy Prompt</button>
      </section>

      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>Paste TRR Result</h3>
        <textarea className="input" rows={12} value={trrText} onChange={e=>setTrrText(e.target.value)} disabled={locked}/>
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <button className="btn" onClick={accept} disabled={locked}>Accept LOC & Services</button>
          <button className="btn secondary" onClick={dl}>Download TXT</button>
        </div>
      </section>
    </div>
  )
}
