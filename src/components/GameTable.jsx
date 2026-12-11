import { Link } from 'react-router-dom'
import { TvIcon, LockIcon, DiceIcon, PadIcon } from './Icons'

// lock: indexes of the 1 / X / 2 pairs that are suspended (dark overlay + lock icon)
function Odds({ odds, lock = [] }) {
  return (
    <div className="game-odds">
      {[0, 1, 2].map((p) => (
        <div key={p} className={`odd-pair ${lock.includes(p) ? 'locked' : ''}`}>
          <button className="odd back">{odds[p * 2] ?? '-'}</button>
          <button className="odd lay">{odds[p * 2 + 1] ?? '-'}</button>
          {lock.includes(p) && <div className="lock-overlay"><LockIcon size={20} /></div>}
        </div>
      ))}
    </div>
  )
}

export default function GameTable({ matches }) {
  return (
    <div className="game-table">
      <div className="gt-head">
        <div className="gt-name">Game</div>
        <div className="gt-cols"><span>1</span><span>X</span><span>2</span></div>
      </div>
      {matches.length === 0 && <div className="no-record">No Record Found</div>}
      {matches.map((m) => (
        <div className="gt-row" key={m.id}>
          <div className="gt-left">
            <Link to={`/match/${m.id}`} className="gt-title">{m.name}{m.date && ` / ${m.date}`}</Link>
            <div className="gt-icons">
              <span className="ic">{m.live && <span className="live-dot" />}</span>
              <span className="ic">{m.tv && <TvIcon size={20} />}</span>
              <span className="ic f">{m.f && 'f'}</span>
              <span className="ic bm">{m.bm && 'BM'}</span>
              <span className="ic">
                {m.e && <span className="e-badge">e</span>}
                {m.game === 'dice' && <DiceIcon size={16} />}
                {m.game === 'pad' && <PadIcon size={20} />}
              </span>
            </div>
          </div>
          {m.noOdds ? <div className="game-odds empty" /> : <Odds odds={m.odds} lock={m.lock} />}
        </div>
      ))}
    </div>
  )
}
