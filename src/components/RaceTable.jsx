import { useEffect, useState } from 'react'
import { RACES } from '../data/racing'
import { TvIcon } from './Icons'

// Horse / greyhound racing: country sub-tabs, then one row per venue with race-time buttons.
export default function RaceTable({ sport }) {
  const countries = Object.keys(RACES[sport])
  const [country, setCountry] = useState(countries[0])
  useEffect(() => setCountry(countries[0]), [sport]) // eslint-disable-line react-hooks/exhaustive-deps
  const venues = RACES[sport][country] || []

  return (
    <div className="race">
      <div className="race-tabs">
        {countries.map((c) => (
          <button key={c} className={c === country ? 'active' : ''} onClick={() => setCountry(c)}>{c}</button>
        ))}
      </div>
      {venues.length === 0 && <div className="no-record">No Record Found</div>}
      {venues.map(([venue, times]) => (
        <div className="race-row" key={venue}>
          <div className="race-venue"><TvIcon size={22} strokeWidth={2.5} /><span>{venue}</span></div>
          <div className="race-times">
            {times.map((t) => {
              const next = t.startsWith('*')
              return <button key={t} className={`race-time ${next ? 'next' : ''}`}>{next ? t.slice(1) : t}</button>
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
