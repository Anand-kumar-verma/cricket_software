import { useState } from 'react'
import { ReportCard } from '../components/Report'
import { DEFAULT_BUTTONS } from '../data/mock'

export default function ButtonValues() {
  const [rows, setRows] = useState(() => JSON.parse(localStorage.getItem('buttons') || 'null') || DEFAULT_BUTTONS)
  const [msg, setMsg] = useState('')
  const set = (i, k, v) => setRows(rows.map((r, j) => (j === i ? (k === 0 ? [v, r[1]] : [r[0], Number(v.replace(/\D/g, '')) || 0]) : r)))
  const save = (e) => { e.preventDefault(); localStorage.setItem('buttons', JSON.stringify(rows)); setMsg('Button values updated successfully.') }

  return (
    <ReportCard title="Set Button Value">
      <form onSubmit={save} className="button-values">
        <div className="bv-head"><span>Price Label</span><span>Price Value</span></div>
        {rows.map((r, i) => (
          <div className="bv-row" key={i}>
            <input value={r[0]} onChange={(e) => set(i, 0, e.target.value)} />
            <input value={r[1]} onChange={(e) => set(i, 1, e.target.value)} />
          </div>
        ))}
        <button className="btn-primary">Update</button>
        {msg && <div className="success">{msg}</div>}
      </form>
    </ReportCard>
  )
}
