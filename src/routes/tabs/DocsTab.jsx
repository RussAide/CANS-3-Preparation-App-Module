import { useParams } from 'react-router-dom'
import { useApp } from '../../store/context'
import { useState } from 'react'
import { downloadText } from '../../utils/save'

export default function DocsTab(){
  const { id } = useParams()
  const { setSharePointLink, sharepoint, saveDoc, isLocked } = useApp()
  const locked = isLocked(id)
  const url = sharepoint[id] || ''
  const [prompt, setPrompt] = useState('Summarize clinical and placement history from intake documents for [Client Name].')
  const [docName, setDocName] = useState('Intake Summary')
  const [docBody, setDocBody] = useState('')

  function onSave(){
    saveDoc(id, { type:'doc', name:docName, body:docBody, ts:new Date().toISOString() })
    alert('Saved in app (non‑PHI). You can download the text file below.')
  }
  function onDownload(){
    const text = `# ${docName}\n\n${docBody}`
    downloadText(`${id}_${docName.replace(/\s+/g,'_')}.txt`, text)
  }

  return (
    <div className="grid">
      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>SharePoint Link</h3>
        <input className="input" placeholder="https://sharepoint/..." value={url} disabled={locked}
               onChange={e=>setSharePointLink(id, e.target.value)} />
        <div className="small">Keep PHI in SharePoint. This app stores only non‑PHI drafts.</div>
        <div style={{marginTop:8}}><a className="btn secondary" href={url||'#'} target="_blank">Open</a></div>
      </section>

      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>EIA Prompt Composer</h3>
        <textarea className="input" rows={6} value={prompt} onChange={e=>setPrompt(e.target.value)} />
        <div className="small">Copy this prompt into your EIA tool. Paste the output into Document Builder.</div>
        <button className="btn" onClick={()=>navigator.clipboard.writeText(prompt)}>Copy Prompt</button>
      </section>

      <section className="card" style={{gridColumn:'span 12'}}>
        <h3>Document Builder</h3>
        <label className="label">Title</label>
        <input className="input" value={docName} onChange={e=>setDocName(e.target.value)} disabled={locked}/>
        <label className="label" style={{marginTop:8}}>Content (paste EIA output)</label>
        <textarea className="input" rows={10} value={docBody} onChange={e=>setDocBody(e.target.value)} disabled={locked}/>
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <button className="btn" onClick={onSave} disabled={locked}>Save in App</button>
          <button className="btn secondary" onClick={onDownload}>Download TXT</button>
        </div>
      </section>
    </div>
  )
}
