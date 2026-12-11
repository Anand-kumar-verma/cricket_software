import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { IMAGES } from '../data/images'
import { TOP_NAV } from '../data/mock'
import { useAuth } from '../auth'
import { SearchIcon, ChevronDown } from './Icons'
import RulesModal from './RulesModal'

export default function Header() {
  const { user, logout } = useAuth()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState(false)
  const [rules, setRules] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const go = (to) => { setOpen(false); nav(to) }

  return (
    <header className="header">
      <div className="header-top">
        <Link to="/" className="logo"><img src={IMAGES.logo} alt="Logo" /></Link>
        <div className="header-right">
          <div className={`search-box ${search ? 'open' : ''}`}>
            {search && <input autoFocus placeholder="All Events" />}
            <button className="icon-btn" onClick={() => setSearch(!search)} aria-label="Search"><SearchIcon size={34} /></button>
          </div>
          <button className="rules-btn" onClick={() => setRules(true)}>Rules</button>
          {user ? (
            <>
              <div className="balance">
                <div>Balance:<b>{user.balance}</b></div>
                <div className="exp" onClick={() => nav('/current-bet')}>Exp:<b>{user.exposure}</b></div>
              </div>
              <div className="user-menu" ref={ref}>
                <button className="user-btn" onClick={() => setOpen(!open)}>{user.username} <ChevronDown size={20} strokeWidth={3} /></button>
                {open && (
                  <div className="user-dropdown">
                    <a onClick={() => go('/account-statement')}>Account Statement</a>
                    <a onClick={() => go('/current-bet')}>Current Bet</a>
                    <a onClick={() => go('/casino-results')}>Casino Results</a>
                    <a onClick={() => go('/button-values')}>Set Button Values</a>
                    <hr />
                    <a onClick={() => { logout(); go('/login') }}>SignOut</a>
                  </div>
                )}
              </div>
            </>
          ) : (
            <button className="login-btn" onClick={() => nav('/login')}>Login</button>
          )}
        </div>
      </div>
      <nav className="topnav">
        {TOP_NAV.map((n) => (
          <NavLink key={n.label} to={n.to} end>
            {n.crash && <img className="aviator-blink" src={IMAGES.aviator} alt="" />}{n.label}
          </NavLink>
        ))}
      </nav>
      {rules && <RulesModal onClose={() => setRules(false)} />}
    </header>
  )
}
