import { NavLink, Routes, Route, useParams } from 'react-router-dom'
import OverviewTab from './tabs/OverviewTab'
import DocsTab from './tabs/DocsTab'
import InterviewsTab from './tabs/InterviewsTab'
import ScoringTab from './tabs/ScoringTab'
import TRRTab from './tabs/TRRTab'
import CMBHSTab from './tabs/CMBHSTab'
import QATab from './tabs/QATab'
import GuideTab from './tabs/GuideTab'

export default function CaseLayout(){
  const { id } = useParams()
  return (
    <div className="card">
      <h2>Case: {id}</h2>
      <div className="tabbar">
        <NavLink to="" end>Overview</NavLink>
        <NavLink to="docs">Docs</NavLink>
        <NavLink to="interviews">Interviews</NavLink>
        <NavLink to="scoring">Scoring</NavLink>
        <NavLink to="trr">TRR & Services</NavLink>
        <NavLink to="cmbhs">CMBHS Prep</NavLink>
        <NavLink to="qa">QA Review</NavLink>
        <NavLink to="guide">Guide</NavLink>
      </div>
      <Routes>
        <Route index element={<OverviewTab/>} />
        <Route path="docs" element={<DocsTab/>} />
        <Route path="interviews" element={<InterviewsTab/>} />
        <Route path="scoring" element={<ScoringTab/>} />
        <Route path="trr" element={<TRRTab/>} />
        <Route path="cmbhs" element={<CMBHSTab/>} />
        <Route path="qa" element={<QATab/>} />
        <Route path="guide" element={<GuideTab/>} />
      </Routes>
    </div>
  )
}
