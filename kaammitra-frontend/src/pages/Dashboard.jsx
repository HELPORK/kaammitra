import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import api from '../api'

export default function Dashboard() {
  const navigate = useNavigate()
  const { user, logout, updateProfile } = useAuth()
  const [available, setAvailable] = useState(user?.isAvailable ?? true)

  if (!user) {
    return (
      <div className="page-wrap" style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'60vh', gap:'16px' }}>
        <div style={{ fontSize:'3rem' }}>🔒</div>
        <div style={{ fontFamily:"'Baloo 2',cursive", fontSize:'1.1rem', fontWeight:'700', color:'var(--dark)' }}>Login Karein</div>
        <div style={{ fontSize:'.82rem', color:'var(--muted)', textAlign:'center' }}>Dashboard dekhne ke liye login zaroori hai</div>
        <button className="submit-btn" style={{ maxWidth:'200px' }} onClick={() => navigate('/login')}>Login Karo 🚀</button>
      </div>
    )
  }

  const handleAvailToggle = async (val) => {
    setAvailable(val)
    const result = await api.patch('/workers/availability', { isAvailable: val })
    toast.success(val ? '✅ Ab aap Available hain!' : '🔴 Status: Busy set kiya')
  }

  const handleShare = () => {
    const msg = `Main ${user.name} hoon — ${user.skill} in ${user.city}. KaamMitra par mujhe dhundho!`
    if (navigator.share) navigator.share({ title:'KaamMitra Profile', text: msg, url: window.location.origin })
    else { navigator.clipboard?.writeText(msg); toast.success('Profile link copy ho gaya!') }
  }

  return (
    <div className="page-wrap">
      {/* Header */}
      <div className="dash-header">
        <div className="dash-greeting">Namaste, {user.name.split(' ')[0]} 👋</div>
        <div className="dash-name">Aapka KaamMitra Dashboard</div>
        <div className="avail-row">
          <div>
            <div className="avail-label">Abhi Available Hain?</div>
            <div className="avail-sub">{available ? 'Haan, Available' : 'Nahi, Busy'}</div>
          </div>
          <label className="toggle">
            <input type="checkbox" checked={available} onChange={e => handleAvailToggle(e.target.checked)}/>
            <span className="toggle-slider"/>
          </label>
        </div>
      </div>

      {/* Stats */}
      <div className="dash-stats">
        <div className="dstat"><div className="dstat-num">{user.profileViews || 0}</div><div className="dstat-lbl">Profile Views</div></div>
        <div className="dstat"><div className="dstat-num">{user.callsReceived || 0}</div><div className="dstat-lbl">Calls Aaye</div></div>
        <div className="dstat"><div className="dstat-num">{user.avgRating || '—'}</div><div className="dstat-lbl">Rating ⭐</div></div>
      </div>

      {/* Actions */}
      <button className="action-btn" onClick={() => navigate('/register')}>✏️ Profile Edit Karo</button>
      <button className="action-btn green" onClick={handleShare}>🟢 WhatsApp pe Share Karo</button>
      <button className="action-btn" onClick={() => { logout(); navigate('/'); toast.success('Logout ho gaye!') }} style={{ color:'#E03030', borderColor:'#FFB0B0' }}>
        🚪 Logout
      </button>

      {/* Recent inquiries */}
      <div style={{ padding:'0 16px' }}>
        <div className="sec-title" style={{ marginBottom:'12px' }}>📩 Recent Inquiries</div>
        <div className="inq-card">
          <div className="inq-head">
            <div className="inq-name">Sunil Das</div>
            <div className="inq-time">2 ghante pehle</div>
          </div>
          <div className="inq-msg">Kal subah kya available hain kya? Bathroom pipe leak hai.</div>
          <button className="inq-reply" onClick={() => toast.success('WhatsApp pe reply bheja!')}>💬 Reply on WhatsApp</button>
        </div>
        <div className="inq-card">
          <div className="inq-head">
            <div className="inq-name">Priya Sahoo</div>
            <div className="inq-time">1 ghanta pehle</div>
          </div>
          <div className="inq-msg">Aapka rate kya hai? AC fitting karwani hai naye ghar mein.</div>
          <button className="inq-reply" onClick={() => toast.success('WhatsApp pe reply bheja!')}>💬 Reply on WhatsApp</button>
        </div>
      </div>
      <div className="spacer"/>
    </div>
  )
}
