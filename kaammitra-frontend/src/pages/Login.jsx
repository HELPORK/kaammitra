import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login, loading } = useAuth()
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async () => {
    if (!phone) { toast.error('Phone number daalein!'); return }
    const result = await login(phone, password)
    if (result.success) {
      toast.success('✅ Login ho gaya!')
      navigate('/dashboard')
    } else {
      toast.error(result.message)
    }
  }

  return (
    <div className="login-wrap" style={{ paddingBottom:'20px' }}>
      <div className="login-top">
        <div className="login-logo">Kaam<span>Mitra</span></div>
        <div className="login-tagline">Login karein aur kaam shuru karein</div>
      </div>

      <div className="login-body">
        <h3>Swagat Hai! 🙏</h3>
        <p>Apna number daalein, hum aapko login karwa denge</p>

        <div className="inp-group">
          <label className="inp-label">Mobile Number</label>
          <div className="phone-row">
            <div className="country-code">🇮🇳 +91</div>
            <input className="inp" style={{ flex:1 }} type="tel" placeholder="98765 43210" value={phone} onChange={e => setPhone(e.target.value)}/>
          </div>
        </div>

        <div className="inp-group">
          <label className="inp-label">Password</label>
          <input className="inp" type="password" placeholder="Apna password daalein" value={password} onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}/>
          <div className="forgot-link">Password bhool gaye?</div>
        </div>

        <button className="submit-btn" onClick={handleLogin} disabled={loading}>
          {loading ? 'Login ho raha hai...' : 'Login Karo 🚀'}
        </button>

        <div className="divider">YA</div>

        <button className="otp-btn" onClick={() => toast('OTP feature aayega jald!')}>📱 OTP se Sign In karo</button>
        <div style={{ fontSize:'.7rem', color:'var(--muted)', textAlign:'center', marginTop:'8px' }}>
          Phone number par ek code aayega — bina password ke login karein
        </div>

        <div className="register-link">
          Naye ho? <a onClick={() => navigate('/register')}>Account Banao →</a>
        </div>
      </div>
    </div>
  )
}
