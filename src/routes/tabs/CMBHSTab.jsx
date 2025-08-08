import { useParams } from 'react-router-dom'
import { useApp } from '../../store/context'
import { useState } from 'react'
import { downloadText } from '../../utils/save'

export default function CMBHSTab(){
  const { id } = useParams()
  const { caseData } = useApp()
  const rows = caseData[id]?.scoring || []
  const trr = caseData[id]?.trrText || ''

  const [includeTRR, setIncludeTRR] = useState(true)

  function exportPacket(){
    const lines = rows.map(r => `${r.domain}, ${r.item}, ${r.score}, ${r.rationale}`).join('\n')
    const text = [
      `Behavioral Health Center at Cypress • Confidential`,
      `Case: ${id}`,
      ``,
      `CANS SCORES:`,
      lines,
      ``,
      includeTRR ? `TRR & SERVICES:\n${trr}` : ``,
      ``,
      `Signatures:`,
      `LPHA ____________________  Date ________`,
      `Supervisor ______________  Date ________`,
      `Program Director ________  Date ________`
    ].join('\n')
    downloadText(`${id}_CMBHS_Packet.txt`, text)
  }

  return (
    <div className="grid">
      <section className="card" style={{gridColumn:'span 12'}}>
        <h3>Export Branded Packet</h3>
        <div className="checkbox">
          <input type="checkbox" checked={includeTRR} onChange={e=>setIncludeTRR(e.target.checked)} />
          <span>Include TRR narrative</span>
        </div>
        <div style={{marginTop:8}}>
          <button className="btn" onClick={exportPacket}>Download Packet (TXT)</button>
          <span className="small" style={{marginLeft:8}}>TXT export avoids PHI risks; upload to SharePoint after review.</span>
        </div>
      </section>
    </div>
  )
}
