import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { RACING, OTHERS, ALL_SPORTS, MATCHES, sportSlug } from '../data/mock'
import { ChevronDown, ChevronUp } from './Icons'

function Section({ title, children }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="side-section">
      <div className="side-head" onClick={() => setOpen(!open)}>
        <span>{title}</span>{open ? <ChevronUp size={20} strokeWidth={3} /> : <ChevronDown size={20} strokeWidth={3} />}
      </div>
      {open && <div>{children}</div>}
    </div>
  )
}

function SportItem({ name }) {
  const [open, setOpen] = useState(false)
  const list = MATCHES.filter((m) => m.sport === sportSlug(name))
  return (
    <>
      <a className="side-item sport" onClick={() => setOpen(!open)}>
        <span className="plus">{open ? '⊟' : '⊞'}</span>{name}
      </a>
      {open && (
        <div className="side-sub">
          {list.length ? list.map((m) => <Link key={m.id} to={`/match/${m.id}`}>{m.name}</Link>) : <span>No events</span>}
        </div>
      )}
    </>
  )
}

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <Section title="Racing Sports">
        {RACING.map((r) => <NavLink key={r.label} to={r.to} className="side-item">{r.label}</NavLink>)}
      </Section>
      <Section title="Others">
        {OTHERS.map((r) => <NavLink key={r.label} to={r.to} className="side-item">{r.label}</NavLink>)}
      </Section>
      <Section title="All Sports">
        {ALL_SPORTS.map((s) => <SportItem key={s} name={s} />)}
      </Section>
    </aside>
  )
}
