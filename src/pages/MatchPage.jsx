import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { MATCHES, DEFAULT_BUTTONS } from '../data/mock'
import { LockIcon } from '../components/Icons'

const getButtons = () => JSON.parse(localStorage.getItem('buttons') || 'null') || DEFAULT_BUTTONS
const vol = (seed) => Math.round(((seed * 9301 + 49297) % 233280) / 233280 * 900 + 50)
const fmt = (v) => (v >= 100 ? v : Number(v.toFixed(2)))

function Box({ v, s, type, onPick, light }) {
  if (v == null) return <div className={`box ${type} ${light ? 'light' : ''}`}><span className="odd-v">-</span></div>
  return (
    <div className={`box ${type} ${light ? 'light' : ''}`} onClick={() => onPick?.(v, type)}>
      <span className="odd-v">{v}</span><span className="odd-s">{s}</span>
    </div>
  )
}

function MarketTable({ title, runners, onPick, maxText = 'Min:100 Max:1L', suspended, single }) {
  return (
    <div className="market">
      <div className="market-head"><span>{title}</span></div>
      <div className="market-row market-cols">
        <div className="runner-col"><span className="minmax">{maxText}</span></div>
        <div className="odds-cols">
          <div className="box empty" /><div className="box empty" />
          <div className="box back hdr">Back</div><div className="box lay hdr">Lay</div>
          <div className="box empty" /><div className="box empty" />
        </div>
      </div>
      {runners.map((r, i) => (
        <div className="market-row" key={r.name}>
          <div className="runner-col"><b>{r.name}</b><span className="pl">0</span></div>
          <div className={`odds-cols ${suspended ? 'suspended' : ''}`} data-title={suspended ? 'SUSPENDED' : ''}>
            {r.b == null ? (
              <><Box type="back" light /><Box type="back" light /><Box type="back" /><Box type="lay" /><Box type="lay" light /><Box type="lay" light /></>
            ) : single ? (
              <>
                <div className="box empty" /><div className="box empty" />
                <Box v={r.b} s={vol(i + 3)} type="back" onPick={(v) => onPick(r.name, v, 'back')} />
                <Box v={r.l} s={vol(i + 4)} type="lay" onPick={(v) => onPick(r.name, v, 'lay')} />
                <div className="box empty" /><div className="box empty" />
              </>
            ) : (
              <>
                <Box v={fmt(r.b * 0.98)} s={vol(i + 1)} type="back" light onPick={(v) => onPick(r.name, v, 'back')} />
                <Box v={fmt(r.b * 0.99)} s={vol(i + 2)} type="back" light onPick={(v) => onPick(r.name, v, 'back')} />
                <Box v={r.b} s={vol(i + 3)} type="back" onPick={(v) => onPick(r.name, v, 'back')} />
                <Box v={r.l} s={vol(i + 4)} type="lay" onPick={(v) => onPick(r.name, v, 'lay')} />
                <Box v={fmt(r.l * 1.01)} s={vol(i + 5)} type="lay" light onPick={(v) => onPick(r.name, v, 'lay')} />
                <Box v={fmt(r.l * 1.02)} s={vol(i + 6)} type="lay" light onPick={(v) => onPick(r.name, v, 'lay')} />
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function Fancy({ onPick }) {
  const rows = [['6 over run', 52, 54], ['10 over run', 84, 86], ['15 over run', 122, 125], ['Fall of 1st wkt runs', 38, 40], ['20 over run', 168, 171], ['1st innings total', null, null]]
  return (
    <div className="market">
      <div className="market-head"><span>Normal</span></div>
      <div className="market-row market-cols">
        <div className="runner-col" />
        <div className="odds-cols fancy"><div className="box lay hdr">No</div><div className="box back hdr">Yes</div><div className="box empty minmax-h">Min/Max</div></div>
      </div>
      {rows.map(([n, no, yes]) => (
        <div className="market-row" key={n}>
          <div className="runner-col"><b>{n}</b><span className="pl">0</span></div>
          <div className={`odds-cols fancy ${no == null ? 'suspended' : ''}`} data-title={no == null ? 'SUSPENDED' : ''}>
            <Box v={no} s={100} type="lay" onPick={(v) => onPick(n, v, 'lay')} />
            <Box v={yes} s={100} type="back" onPick={(v) => onPick(n, v, 'back')} />
            <div className="box empty minmax-cell">100<br />50000</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function MatchPage() {
  const { id } = useParams()
  const m = MATCHES.find((x) => String(x.id) === id) || MATCHES[0]
  const parts = m.name.split(/ v | - /)
  const [a, b] = parts.length > 1 ? parts : [m.name, 'The Field']
  const [bet, setBet] = useState(null)
  const [stake, setStake] = useState('')
  const [tvOpen, setTvOpen] = useState(false)
  const buttons = getButtons()

  const o = m.odds
  const runners = [{ name: a, b: o[0], l: o[1] }, { name: b, b: o[4], l: o[5] }]
  if (o[2] != null && !/cricket|tennis/.test(m.sport)) runners.splice(1, 0, { name: 'The Draw', b: o[2], l: o[3] })
  const bmRunners = runners.map((r) => ({ ...r, b: r.b && Math.round((r.b - 1) * 100), l: r.l && Math.round((r.l - 1) * 100) }))
  const pick = (runner, odds, type) => { setBet({ runner, odds, type }); setStake('') }

  return (
    <div className="match-page">
      <div className="match-left">
        <div className="match-header">
          <span>{m.name}</span><span>{m.date}</span>
        </div>
        {m.live && (
          <div className="scorecard">
            <div><b>{a}</b><span>186-4 (32.3)</span></div>
            <div className="sc-mid">CRR 5.72 • RRR 5.60</div>
            <div><b>{b}</b><span>283-8 (50.0)</span></div>
          </div>
        )}
        <MarketTable title="MATCH_ODDS" runners={runners} onPick={pick} suspended={!!m.lock?.length} />
        {m.bm && <MarketTable title="Bookmaker" runners={bmRunners} onPick={pick} maxText="Min:100 Max:5L" single />}
        {m.f && <Fancy onPick={pick} />}
      </div>

      <div className="match-right">
        <div className="side-card">
          <div className="side-card-head" onClick={() => setTvOpen(!tvOpen)}>Live Match <span className="tv-tag">{tvOpen ? '▲' : 'live stream started'}</span></div>
          {tvOpen && <div className="tv-box">Live stream is not available in static demo</div>}
        </div>
        <div className="side-card">
          <div className="side-card-head">Place Bet</div>
          {bet ? (
            <div className={`bet-form ${bet.type}`}>
              <div className="bet-row bet-labels"><span>(Bet for)</span><span>Odds</span><span>Stake</span><span>Profit</span></div>
              <div className="bet-row">
                <span className="bet-runner"><button className="x" onClick={() => setBet(null)}>×</button>{bet.runner}</span>
                <input value={bet.odds} readOnly />
                <input value={stake} onChange={(e) => setStake(e.target.value.replace(/\D/g, ''))} />
                <span>{stake ? Math.round((bet.odds >= 50 ? bet.odds / 100 : bet.odds - 1) * stake) : 0}</span>
              </div>
              <div className="stake-btns">
                {buttons.map(([label, val]) => <button key={label} onClick={() => setStake(String(val))}>{label}</button>)}
              </div>
              <div className="bet-actions">
                <button className="btn-reset" onClick={() => setStake('')}>Reset</button>
                <button className="btn-submit" onClick={() => alert('Static UI demo: bets are not placed.')}>Submit</button>
              </div>
            </div>
          ) : <div className="side-empty">Click on any odds to place a bet</div>}
        </div>
        <div className="side-card">
          <div className="side-card-head">My Bet</div>
          <table className="my-bet"><thead><tr><th>Matched Bet</th><th>Odds</th><th>Stake</th></tr></thead>
            <tbody><tr><td colSpan="3" className="side-empty">No records found</td></tr></tbody></table>
        </div>
      </div>
    </div>
  )
}
