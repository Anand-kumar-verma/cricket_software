import { useEffect } from 'react'
import Footer from '../components/Footer'
import terms from '../data/terms.txt?raw'
import responsible from '../data/responsible.txt?raw'

// Text format (one line each): "# " section heading, "-> " list item, "@ " link, "! " bold line, anything else = paragraph.
const DOCS = {
  terms: { title: 'Terms and Conditions', text: terms },
  responsible: { title: 'Responsible Gaming and Player Protection Information Policy', text: responsible },
}

function Line({ line }) {
  if (line.startsWith('# ')) return <h5>{line.slice(2)}</h5>
  if (line.startsWith('-> ')) return <div className="doc-item">{line}</div>
  if (line.startsWith('@ ')) { const url = line.slice(2); return <a className="doc-link" href={`https://${url}`} target="_blank" rel="noreferrer">{url}</a> }
  if (line.startsWith('! ')) return <p><b>{line.slice(2)}</b></p>
  return <p>{line}</p>
}

export default function DocPage({ doc }) {
  const { title, text } = DOCS[doc]
  useEffect(() => { window.scrollTo(0, 0) }, [doc])
  return (
    <div className="doc-page">
      <div className="doc-body">
        <h4>{title}</h4>
        {text.split(/\r?\n/).filter(Boolean).map((l, i) => <Line key={i} line={l} />)}
      </div>
      <Footer />
    </div>
  )
}
