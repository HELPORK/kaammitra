import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import WorkerCard from '../components/WorkerCard'

const SKILLS = ['🔧 Plumber','⚡ Electrician','🪚 Carpenter','🍳 Cook','❄️ AC Repair','🚗 Driver','🎨 Painter','🏗️ Mason']
const CATS = [
  {icon:'🔧',name:'Plumber',skill:'Plumber'},
  {icon:'⚡',name:'Bijli Mistri',skill:'Electrician'},
  {icon:'🪚',name:'Carpenter',skill:'Carpenter'},
  {icon:'❄️',name:'AC Repair',skill:'AC Repair'},
  {icon:'🍳',name:'Cook',skill:'Cook'},
  {icon:'🚗',name:'Driver',skill:'Driver'},
  {icon:'🎨',name:'Painter',skill:'Painter'},
  {icon:'🏗️',name:'Mason',skill:'Mason'},
]

export default function Home() {
  const navigate = useNavigate()
  const [workers, setWorkers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeChip, setActiveChip] = useState('')

  useEffect(() => {
    fetchWorkers()
  }, [])

  const fetchWorkers = async () => {
    try {
      const { data } = await api.get('/workers?available=true')
      setWorkers(data.slice(0, 5))
    } catch {
      // Backend not connected — show empty state
    } finally {
      setLoading(false)
    }
  }

  const goSearch = (skill = '') => {
    navigate(`/search?skill=${skill}`)
  }

  return (
    <div className="page-wrap">
      {/* Top bar */}
      <div className="top-bar">
        <div className="logo-text">Kaam<span>Mitra</span></div>
        <div style={{ display:'flex', gap:'8px' }}>
          <div className="icon-btn">🔔</div>
          <div className="icon-btn" onClick={() => navigate('/login')}>👤</div>
        </div>
      </div>

      {/* Hero */}
      <div className="hero-banner">
        <div className="hero-tag">🇮🇳 Jajpur, Odisha se shuru</div>
        <div className="hero-title">Apna Kaam,<br/>Apni Pehchaan</div>
        <div className="hero-sub">Skilled workers, ek tap door</div>
        <div className="hero-search">
          <input
            type="text"
            placeholder="Plumber, Electrician, Cook..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && goSearch(search)}
          />
          <button className="search-go" onClick={() => goSearch(search)}>Dhundo 🔍</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-item"><div className="stat-num">{workers.length || '500'}+</div><div className="stat-lbl">Workers</div></div>
        <div className="stat-item"><div className="stat-num">12+</div><div className="stat-lbl">Skills</div></div>
        <div className="stat-item"><div className="stat-num">4.8★</div><div className="stat-lbl">Avg Rating</div></div>
      </div>

      {/* Skill chips */}
      <div className="scroll-row">
        <div className={`skill-chip ${activeChip===''?'sel':''}`} onClick={() => { setActiveChip(''); goSearch('') }}>✨ Sab</div>
        {SKILLS.map(s => {
          const skill = s.split(' ').slice(1).join(' ')
          return (
            <div key={s} className={`skill-chip ${activeChip===skill?'sel':''}`}
              onClick={() => { setActiveChip(skill); goSearch(skill) }}>
              {s}
            </div>
          )
        })}
      </div>

      {/* Categories */}
      <div className="section">
        <div className="sec-head">
          <div className="sec-title">🗂️ Sabhi Kaam</div>
          <div className="see-all" onClick={() => navigate('/search')}>Sab dekho →</div>
        </div>
        <div className="cat-grid">
          {CATS.map(c => (
            <div key={c.skill} className="cat-item" onClick={() => goSearch(c.skill)}>
              <div className="cat-icon">{c.icon}</div>
              <div className="cat-name">{c.name}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="spacer"/>
      <div className="ornament">✦ ✦ ✦</div>

      {/* Workers nearby */}
      <div className="section">
        <div className="sec-head">
          <div className="sec-title">📍 Aapke Paas ke Workers</div>
          <div className="see-all" onClick={() => navigate('/search')}>Sab dekho →</div>
        </div>
        {loading ? (
          <div className="loader"><div className="spinner"/></div>
        ) : workers.length > 0 ? (
          <div className="workers-list">
            {workers.map(w => <WorkerCard key={w._id} worker={w}/>)}
          </div>
        ) : (
          <div className="empty-state">
            🔌 Backend se connect karo<br/>
            <small>Workers yahan dikhenge</small>
          </div>
        )}
      </div>

      <div className="spacer"/>

      {/* Join banner */}
      <div className="join-banner">
        <h3>Kya aap skilled worker hain? 🔨</h3>
        <p>Free profile banao aur Jajpur mein apne pehle customer tak pahuncho. Bilkul FREE!</p>
        <button className="btn-white" onClick={() => navigate('/register')}>Abhi Register Karo! 🚀</button>
      </div>

      <div className="spacer"/>
    </div>
  )
}
