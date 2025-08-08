import { useParams } from 'react-router-dom'
import { useApp } from '../../store/context'
import { useState } from 'react'
import { downloadText } from '../../utils/save'

export default function QATab(){
  const { id } = useParams()
  const { approveLock, unlock, isLocked } = useApp()
  const locked = isLocked(id)

  const [approver, setApprover] = useState('')
  const [role, setRole] = useState('LPHA')
  const [qaNotes, setQaNotes] = useState('')

  function doApprove(){
    if(!approver){ alert('Enter approver name'); return }
    approveLock(id, approver, role)
    alert('Approved & locked.')
  }
  function doUnlock(){
    unlock(id, role)
    alert('Unlocked (LPHA/Supervisor only).')
  }
  function exportCsv(){
    const lines = [
      'Case,Approver,Role,Status,Notes',
      `${id},${approver},${role},${locked?'Locked':'Draft'},"${qaNotes.replace(/"/g,'""')}"`
    ].join('\n')
    downloadText(`${id}_QA.csv`, lines)
  }

  return (
    <div className="grid">
      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>QA Review</h3>
        <label className="label">Approver Name</label>
        <input className="input" value={approver} onChange={e=>setApprover(e.target.value)} />
        <label className="label" style={{marginTop:8}}>Role</label>
        <select className="input" value={role} onChange={e=>setRole(e.target.value)}>
          <option>LPHA</option>
          <option>Supervisor</option>
        </select>
        <label className="label" style={{marginTop:8}}>QA Notes</label>
        <textarea className="input" rows={6} value={qaNotes} onChange={e=>setQaNotes(e.target.value)} />
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <button className="btn" onClick={doApprove}>Approve & Lock</button>
          <button className="btn secondary" onClick={doUnlock}>Unlock</button>
          <button className="btn secondary" onClick={exportCsv}>Export QA CSV</button>
        </div>
      </section>
    </div>
  )
}
