import { useParams } from 'react-router-dom'
import { useApp } from '../../store/context'

export default function OverviewTab(){
  const { id } = useParams()
  const { isLocked, caseData } = useApp()
  const locked = isLocked(id)
  const stamp = caseData[id]?.approvedAt
  const approver = caseData[id]?.approverName
  const role = caseData[id]?.role

  return (
    <div className="grid">
      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>Status {locked && <span className="badge">Locked</span>}</h3>
        {locked && <div className="small">Approved by {approver} ({role}) on {stamp}</div>}
        <ul className="list">
          <li className="checkbox"><input type="checkbox" disabled={locked}/> Intake Docs Verified</li>
          <li className="checkbox"><input type="checkbox" disabled={locked}/> Collateral Interviews Completed</li>
          <li className="checkbox"><input type="checkbox" disabled={locked}/> Final Scores Entered</li>
          <li className="checkbox"><input type="checkbox" disabled={locked}/> Packet Generated</li>
          <li className="checkbox"><input type="checkbox" disabled={locked}/> QA Approved</li>
        </ul>
      </section>
      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>Reassessment</h3>
        <div className="small">Set and track reassessment date (placeholder)</div>
        <input className="input" type="date" disabled={locked}/>
      </section>
    </div>
  )
}
