import { useState } from 'react'
import { ReportCard, Pager, today } from '../components/Report'
import { CASINO_RESULTS, CASINO } from '../data/mock'

export default function CasinoResults() {
  const [shown, setShown] = useState(false)
  return (
    <ReportCard title="Casino Results">
      <form className="filters" onSubmit={(e) => { e.preventDefault(); setShown(true) }}>
        <input type="date" defaultValue={today()} />
        <select defaultValue="">
          <option value="" disabled>Select Casino Type</option>
          {CASINO.map((g) => <option key={g.slug} value={g.slug}>{g.name}</option>)}
        </select>
        <button className="btn-primary">Submit</button>
      </form>
      <div className="table-wrap">
        <table className="report-table">
          <thead><tr><th>Round ID</th><th>Winner</th></tr></thead>
          <tbody>
            {shown ? CASINO_RESULTS.map((r) => <tr key={r.round}><td className="link">{r.round}</td><td>{r.winner}</td></tr>)
              : <tr><td colSpan="2" className="no-data">No records found</td></tr>}
          </tbody>
        </table>
      </div>
      <Pager />
    </ReportCard>
  )
}
