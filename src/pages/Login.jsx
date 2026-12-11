import { useNavigate } from 'react-router-dom'
import { IMAGES } from '../data/images'
import { useAuth } from '../auth'

export default function Login() {
  const nav = useNavigate()
  const { loginDemo } = useAuth()
  const demo = () => { loginDemo(); nav('/') }

  return (
    <div className="login-page">
      <div className="login-wrap">
        <img className="login-logo" src={IMAGES.logo} alt="Logo" />
        <div className="login-box">
          <h4>LOGIN <span>👤</span></h4>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="field"><input placeholder="Username" disabled /><span>👤</span></div>
            <div className="field"><input type="password" placeholder="Password" disabled /><span>🔑</span></div>
            <button type="submit" className="login-submit" disabled title="Static UI: use the demo ID">Login ➜</button>
            <button type="button" className="login-submit demo" onClick={demo}>Login with demo ID ➜</button>
          </form>
          <small>This site is static UI. Use "Login with demo ID" to continue.</small>
        </div>
      </div>
    </div>
  )
}
