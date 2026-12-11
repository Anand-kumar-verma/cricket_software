import { NavLink, useParams } from 'react-router-dom'
import { CASINO_CATEGORIES, CRASH, casinoByCategory } from '../data/mock'

export default function CasinoList() {
  const { cat } = useParams()

  if (cat === 'crash') {
    return (
      <div className="crash-grid">
        {CRASH.map((g) => <a key={g.slug} className="crash-tile"><img src={g.img} alt={g.name} /></a>)}
      </div>
    )
  }

  // Unknown slugs (e.g. Our Virtual, Live Casino from the sidebar) show every game under "All Casino".
  const active = CASINO_CATEGORIES.some((c) => c.slug === cat) ? cat : 'all-casino'
  const games = casinoByCategory(active)

  return (
    <div className="casino-page">
      <nav className="casino-menu">
        {CASINO_CATEGORIES.map((c) => (
          <NavLink key={c.slug} to={`/casino/${c.slug}`} className={c.slug === active ? 'active' : ''}>{c.label}</NavLink>
        ))}
      </nav>
      <div className="casino-tiles">
        {games.length === 0 && <div className="no-record">No Record Found</div>}
        {games.map((g) => (
          <a key={g.slug} className="casino-thumb"><img src={g.img} alt={g.name} /></a>
        ))}
      </div>
    </div>
  )
}
