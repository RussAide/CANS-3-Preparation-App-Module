import React from 'react'
import { useParams } from 'react-router-dom'
import '../../styles.css'

export default function GuideTab() {
  const { id } = useParams()

  return (
    <div className="grid">
      <section className="card" style={{gridColumn:'span 12'}}>
        <h2>Quick User Guide {id ? <span className="badge">Case: {id}</span> : null}</h2>
        <p className="small">This guide is non‑PHI. Use SharePoint links for any protected content.</p>
      </section>

      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>1) Create / Open a Case</h3>
        <ol className="list">
          <li>Click <span className="kbd">New Case</span> → enter Case ID, Client Name, DOB, and Stage.</li>
          <li>After saving, you’ll land on the case dashboard.</li>
          <li>Use the tabs to move through Docs → Interviews → Scoring → TRR → CMBHS → QA.</li>
        </ol>
        <hr/>
        <h3>2) Docs (SharePoint + EIA Docs)</h3>
        <ol className="list">
          <li>Paste the SharePoint case folder URL (preferred for PHI). Click <span className="kbd">Open</span> to verify.</li>
          <li>Use EIA Prompt Composer → copy prompt → run in EIA → paste output → Save/Download.</li>
        </ol>
      </section>

      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>3) Interviews (Script → Notes → Report)</h3>
        <ol className="list">
          <li>Pick Cheat Sheet (Youth / Caregiver / External). Copy if needed.</li>
          <li>Take Live Notes (auto-saved locally).</li>
          <li>Generate EIA Prompt from notes → paste result into report → Save/Download.</li>
        </ol>
        <hr/>
        <h3>4) Scoring (Import + Override)</h3>
        <ol className="list">
          <li>Paste EIA output as CSV rows (Domain, Item, Score, Rationale).</li>
          <li>LPHA/Supervisor can override any field.</li>
          <li>Click <span className="kbd">Mark Final CANS</span> when complete.</li>
        </ol>
      </section>

      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>5) TRR & Services (EIA‑Driven)</h3>
        <ol className="list">
          <li>Copy TRR prompt built from your scores → run in EIA.</li>
          <li>Paste result → Accept LOC & Services → Save/Download.</li>
        </ol>
        <hr/>
        <h3>6) CMBHS Prep (Branded Packet)</h3>
        <ol className="list">
          <li>Export Packet (TXT) with logo header + signatures.</li>
          <li>Upload to SharePoint and proceed with CMBHS.</li>
        </ol>
      </section>

      <section className="card" style={{gridColumn:'span 6'}}>
        <h3>7) QA & Approval Lock</h3>
        <ol className="list">
          <li>Fill QA fields → Approve & Lock (LPHA/Supervisor).</li>
          <li>Export QA CSV.</li>
          <li>Unlock only if LPHA/Supervisor.</li>
        </ol>
        <hr/>
        <h3>8) Troubleshooting</h3>
        <ul className="list">
          <li>Blank screen: HashRouter + redirects already configured.</li>
          <li>Downloads: Uses blob; allow pop‑ups.</li>
          <li>Local data clears after 30 days.</li>
        </ul>
      </section>
    </div>
  )
}
