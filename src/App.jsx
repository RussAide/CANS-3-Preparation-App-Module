import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import CaseList from './routes/CaseList'
import CaseLayout from './routes/CaseLayout'
import { AppProvider } from './store/StoreProvider.jsx'

export default function App(){
  return (
    <AppProvider>
      <div className="nav">
        <img src="/logo.png" alt="Adolbi Care" onError={(e)=>{e.currentTarget.src='/logo.svg'}}/>
        <NavLink to="/" end>Cases</NavLink>
        <NavLink to="/cases/new">New Case</NavLink>
        <NavLink to="/cases/MF-001/guide">Guide</NavLink>
        <div className="right small">CANS Final Prep & Interview</div>
      </div>
      <div className="container">
        <Banner />
        <Routes>
          <Route path="/" element={<CaseList/>} />
          <Route path="/cases/:id/*" element={<CaseLayout/>} />
          <Route path="/cases/new" element={<NewCase/>} />
        </Routes>
        <div className="footer">© {new Date().getFullYear()} Adolbi Care · Internal</div>
      </div>
    </AppProvider>
  )
}

function Banner(){
  return <div className="banner small">No PHI is stored in this app. Use SharePoint links for protected content.</div>
}

function NewCase(){
  const navigate = useNavigate()
  function onSubmit(e){
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const id = fd.get('id').trim()
    const name = fd.get('name').trim()
    const dob = fd.get('dob')
    const owner = fd.get('owner') || 'QMHP'
    const stage = fd.get('stage') || 'Intake'
    if(!id || !name){ alert('Case ID and Name are required'); return }
    const payload = { id, name, dob, owner, stage, reassessmentDue:'', risk:[] }
    window.appApi.addCase(payload)
    navigate(`/cases/${id}`)
  }
  return (
    <div className="card">
      <h2>Create Case</h2>
      <form onSubmit={onSubmit} style={{display:'grid', gap:8, maxWidth:520}}>
        <label className="label">Case ID</label>
        <input className="input" name="id" placeholder="e.g., AB-123" />
        <label className="label">Client Name</label>
        <input className="input" name="name" placeholder="Full name" />
        <label className="label">DOB</label>
        <input className="input" type="date" name="dob" />
        <label className="label">Owner</label>
        <select className="input" name="owner">
          <option>QMHP</option>
          <option>LPHA</option>
          <option>Supervisor</option>
        </select>
        <label className="label">Stage</label>
        <select className="input" name="stage">
          <option>Intake</option>
          <option>Interviews</option>
          <option>Scoring</option>
          <option>TRR</option>
          <option>QA</option>
        </select>
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <button className="btn" type="submit">Save</button>
          <button className="btn secondary" type="button" onClick={()=>navigate('/')}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
