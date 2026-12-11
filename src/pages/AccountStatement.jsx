import { ReportCard, Pager, ShowEntries, today, weekAgo } from '../components/Report'
import { STATEMENT } from '../data/mock'

export default function AccountStatement() {
  return (
    <ReportCard title="Account Statement">
      <form className="filters" onSubmit={(e) => e.preventDefault()}>
        <input type="date" defaultValue={weekAgo()} />
        <input type="date" defaultValue={today()} />
        <select defaultValue="all">
          <option value="all">All</option><option value="deposit">Deposit/Withdraw Reports</option>
          <option value="sport">Sport Report</option><option value="casino">Casino Reports</option>
        </select>
        <button className="btn-primary">Submit</button>
      </form>
      <ShowEntries />
      <div className="table-wrap">
        <table className="report-table">
          <thead><tr><th>Date</th><th>Sr no</th><th>Credit</th><th>Debit</th><th>Pts</th><th>Remark</th></tr></thead>
          <tbody>
            {STATEMENT.map((r) => (
              <tr key={r.sr}>
                <td>{r.date}</td><td>{r.sr}</td><td className="green">{r.credit}</td><td className="red">{r.debit}</td><td>{r.pts}</td><td>{r.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pager />
    </ReportCard>
  )
}
