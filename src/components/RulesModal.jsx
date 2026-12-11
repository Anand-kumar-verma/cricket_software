import { useState } from 'react'
import { RULES } from '../data/mock'

export default function RulesModal({ onClose }) {
  const keys = Object.keys(RULES)
  const [k, setK] = useState(keys[0])
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal rules-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head"><span>Rules</span><button onClick={onClose}>×</button></div>
        <div className="rules-body">
          <div className="rules-list">
            {keys.map((x) => <a key={x} className={x === k ? 'active' : ''} onClick={() => setK(x)}>{x}</a>)}
          </div>
          <div className="rules-content">
            <h4>{k}</h4>
            <ol>{RULES[k].map((r) => <li key={r}>{r}</li>)}</ol>
          </div>
        </div>
      </div>
    </div>
  )
}
