import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import GameTable from '../components/GameTable'
import RaceTable from '../components/RaceTable'
import { RACES } from '../data/racing'
import CasinoGrid from '../components/CasinoGrid'
import { BallIcon, BoxingIcon } from '../components/Icons'
import { FEATURED, SPORT_TABS, MATCHES, CASINO, sportSlug } from '../data/mock'

export default function Home() {
  const { sport } = useParams()
  const [tab, setTab] = useState(sport || 'cricket')
  const tabsRef = useRef(null)

  // Slide the clicked tab to the left edge so the hidden tabs after it come into view.
  const scrollToTab = (el, smooth = true) => {
    const box = tabsRef.current
    if (box && el) box.scrollTo({ left: el.offsetLeft, behavior: smooth ? 'smooth' : 'auto' })
  }
  const selectTab = (id, el) => { setTab(id); scrollToTab(el) }

  useEffect(() => {
    const id = sport || 'cricket'
    setTab(id)
    const box = tabsRef.current
    if (box) scrollToTab(box.children[SPORT_TABS.findIndex((t) => sportSlug(t) === id)], false)
  }, [sport])

  return (
    <>
      {/* Featured matches + sport tabs appear only on HOME, not on /sport/:sport pages */}
      {!sport && (
        <>
          <div className="featured">
            {FEATURED.map((f) => (
              <Link key={f.name} to={`/match/${f.id}`} className="featured-item">
                {f.icon === 'boxing' ? <BoxingIcon size={20} /> : <BallIcon size={20} />}
                <span>{f.name}</span>
              </Link>
            ))}
          </div>
          <div className="sport-tabs" ref={tabsRef}>
            {SPORT_TABS.map((t) => (
              <button key={t} className={tab === sportSlug(t) ? 'active' : ''} onClick={(e) => selectTab(sportSlug(t), e.currentTarget)}>{t}</button>
            ))}
          </div>
        </>
      )}
      {RACES[tab] ? <RaceTable sport={tab} /> : <GameTable matches={MATCHES.filter((m) => m.sport === tab)} />}
      <CasinoGrid games={CASINO} />
    </>
  )
}
