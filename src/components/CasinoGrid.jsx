export default function CasinoGrid({ games }) {
  if (!games.length) return <div className="no-data">No real-time records found</div>
  return (
    <div className="casino-grid">
      {games.map((g) => (
        <a className="casino-tile" key={g.slug}>
          <img src={g.img} alt={g.name} />
          <div className="casino-name">{g.name}</div>
        </a>
      ))}
    </div>
  )
}
