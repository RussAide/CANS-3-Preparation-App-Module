import { Link } from 'react-router-dom'
import { useApp } from '../store/context'

export default function CaseList(){
  const { cases } = useApp()
  return (
    <div className="card">
      <div className="flex">
        <h2>Cases</h2>
        <div className="right small">Filter by risk, stage, owner (placeholder)</div>
      </div>
      <table className="table">
        <thead>
          <tr><th>Client</th><th>Stage</th><th>Risk Flags</th><th>Owner</th><th>Reassess Due</th><th>Updated</th><th></th></tr>
        </thead>
        <tbody>
          {cases.map(c => (
            <tr key={c.id}>
              <td><strong>{c.name}</strong><div className="small">{c.id} • DOB {c.dob || '—'}</div></td>
              <td><span className="badge">{c.stage}</span></td>
              <td>{(c.risk||[]).map(r => <span key={r} className="badge" style={{marginRight:6}}>{r}</span>)}</td>
              <td>{c.owner}</td>
              <td>{c.reassessmentDue || '—'}</td>
              <td>{c.updated || '—'}</td>
              <td><Link to={`/cases/${c.id}`}>Open</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
