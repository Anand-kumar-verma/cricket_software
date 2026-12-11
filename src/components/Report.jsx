export function ReportCard({ title, children }) {
  return (
    <div className="report">
      <div className="report-head">{title}</div>
      <div className="report-body">{children}</div>
    </div>
  )
}

export function Pager() {
  return (
    <div className="pager">
      <button>First</button><button>Prev</button><button className="active">1</button><button>Next</button><button>Last</button>
    </div>
  )
}

export function ShowEntries() {
  return (
    <div className="entries-row">
      <label>Show <select defaultValue="10"><option>10</option><option>20</option><option>30</option><option>40</option><option>50</option></select> Entries</label>
      <label>Search: <input placeholder="0 records..." /></label>
    </div>
  )
}

const local = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10)
export const today = () => local(new Date())
export const weekAgo = () => local(new Date(Date.now() - 7 * 864e5))
