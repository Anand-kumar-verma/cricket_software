import { useState } from 'react'
import { ReportCard, Pager, ShowEntries } from '../components/Report'

export default function CurrentBet() {
  const [type, setType] = useState('sports')
  return (
    <ReportCard title="Current Bets">
      <div className="filters">
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="sports">Sports</option><option value="casino">Casino</option>
        </select>
        <div className="radios">
          <label><input type="radio" name="side" defaultChecked /> All</label>
          <label><input type="radio" name="side" /> Back</label>
          <label><input type="radio" name="side" /> Lay</label>
        </div>
        <div className="totals">Total Bets: <b>0</b> &nbsp; Total Amount: <b>0</b></div>
      </div>
      <ShowEntries />
      <div className="table-wrap">
        <table className="report-table">
          <thead><tr><th>Event Type</th><th>Event Name</th><th>Runner Name</th><th>Bet Type</th><th>User Rate</th><th>Amount</th><th>Place Date</th></tr></thead>
          <tbody><tr><td colSpan="7" className="no-data">No records found</td></tr></tbody>
        </table>
      </div>
      <Pager />
    </ReportCard>
  )
}
