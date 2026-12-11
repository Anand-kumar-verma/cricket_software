import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { IMAGES } from '../data/images'
import { useAuth } from '../auth'

const UserIcon = () => (
  <svg width="22" height="24" viewBox="0 0 448 512" fill="currentColor"><path d="M224 256a128 128 0 100-256 128 128 0 000 256zm89.6 32h-16.7a174 174 0 01-145.8 0h-16.7A134.4 134.4 0 000 422.4V464a48 48 0 0048 48h352a48 48 0 0048-48v-41.6A134.4 134.4 0 00313.6 288z" /></svg>
)
const KeyIcon = () => (
  <svg width="24" height="24" viewBox="0 0 512 512" fill="currentColor"><path d="M512 176a176 176 0 01-208.6 173l-24 27a24 24 0 01-18 8H224v40a24 24 0 01-24 24h-40v40a24 24 0 01-24 24H24a24 24 0 01-24-24v-78a24 24 0 017-17l161.8-161.8A176 176 0 11512 176zm-176-48a48 48 0 1096 0 48 48 0 00-96 0z" /></svg>
)
const SignInIcon = () => (
  <svg width="26" height="22" viewBox="0 0 512 512" fill="currentColor"><path d="M416 448h-84a12 12 0 01-12-12v-40a12 12 0 0112-12h84a32 32 0 0032-32V160a32 32 0 00-32-32h-84a12 12 0 01-12-12V76a12 12 0 0112-12h84a96 96 0 0196 96v192a96 96 0 01-96 96zm-47-201L201 79c-15-15-41-4.5-41 17v96H24a24 24 0 00-24 24v96a24 24 0 0024 24h136v96c0 21.5 26 32 41 17l168-168a24 24 0 000-34z" /></svg>
)
const HandDownIcon = () => (
  <svg width="26" height="34" viewBox="0 0 26 34" fill="currentColor"><rect x="3" y="0" width="18" height="6" rx="1.5" /><rect x="15" y="1.5" width="3" height="3" rx="1" fill="#fff" /><path d="M2 8h20a3 3 0 013 3v4a3 3 0 01-3 3h-6v13a3 3 0 01-6 0V18H5a3 3 0 01-3-3z" /></svg>
)

export default function Login() {
  const nav = useNavigate()
  const { loginDemo } = useAuth()
  const [msg, setMsg] = useState('')
  const demo = () => { loginDemo(); nav('/') }

  return (
    <div className="login-page">
      <div className="login-main">
        <img className="login-logo" src={IMAGES.logo} alt="Logo" />
        <div className="login-box">
          <h4>Login <HandDownIcon /></h4>
          {/* Static UI: the form never sends anything; only the demo button logs in. */}
          <form onSubmit={(e) => { e.preventDefault(); setMsg('Static UI: please use "Login with demo ID".') }} autoComplete="off">
            <div className="field"><input placeholder="Username" /><span><UserIcon /></span></div>
            <div className="field"><input type="password" placeholder="Password" /><span><KeyIcon /></span></div>
            <button type="submit" className="login-submit">Login <SignInIcon /></button>
            <button type="button" className="login-submit" onClick={demo}>Login with demo ID <SignInIcon /></button>
            {msg && <div className="login-msg">{msg}</div>}
          </form>
        </div>
      </div>
      <div className="footer-bar login-footer">
        <div className="footer-links"><Link to="/terms">Terms and Conditions</Link><Link to="/responsible-gaming">Responsible Gaming</Link></div>
        <div className="support">24X7 Support</div>
        <div />
      </div>
    </div>
  )
}
