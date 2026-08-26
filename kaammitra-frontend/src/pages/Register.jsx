import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

const SKILLS = ['Plumber','Electrician','Carpenter','AC Repair','Car Mechanic','Cook / Khana Banana','Painter','Daily Labour','Mason / Mistri','Driver','Welder','Other']

export default function Register() {
  const navigate = useNavigate()
  const { register, loading } = useAuth()
  const [rateType, setRateType] = useState('visit')
  const [form, setForm] = useState({
    name:'', phone:'', password:'', role:'worker',
    skill:'', experience:'', city:'Jajpur', area:'',
    rateVisit:'', rateDay:'', bio:''
  })

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = async () => {
    if (!form.name || !form.phone || !form.skill) {
      toast.error('Naam, phone aur skill zaroori hai!')
      return
    }
    if (form.phone.length < 10) {
      toast.error('Sahi phone number daalein!')
      return
    }
    const result = await register({
      ...form,
      experience: Number(form.experience),
      rateVisit: Number(form.rateVisit),
      rateDay: Number(form.rateDay),
      password: form.password || form.phone, // default password = phone
    })
    if (result.success) {
      toast.success('🎉 Profile ban gaya!')
      navigate('/dashboard')
    } else {
      toast.error(result.message || 'Kuch error hua')
    }
  }

  const [photo, setPhoto] = useState(null)
const [photoPreview, setPhotoPreview] = useState(null)
const [uploading, setUploading] = useState(false)

const handlePhotoSelect = (e) => {
  const file = e.target.files[0]
  if (!file) return
  setPhoto(file)
  setPhotoPreview(URL.createObjectURL(file))
}

const uploadPhoto = async (userId) => {
  if (!photo) return null
  setUploading(true)
  try {
    const formData = new FormData()
    formData.append('photo', photo)
    const token = localStorage.getItem('km_token')
    const res = await fetch('/api/upload/profile-photo', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    })
    const data = await res.json()
    return data.url
  } catch {
    return null
  } finally {
    setUploading(false)
  }
}

  return (
    <div className="page-wrap">
      <div className="form-header" style={{ background:'linear-gradient(135deg,#FF6B00,#FF8C38)' }}>
        <h2>Worker Bano — Free Mein! 🚀</h2>
        <p>Apna profile banao aur kaam pao</p>
      </div>

      <div className="form-body">
        <div className="photo-upload" onClick={() => toast('Photo upload feature aayega! 📸')}>
        
        <div style={{ textAlign:'center', marginBottom:'16px' }}>
  <label htmlFor="photoInput" style={{ cursor:'pointer' }}>
    <div className="photo-upload">
      {photoPreview ? (
        <img
          src={photoPreview}
          alt="preview"
          style={{ width:'100%', height:'100%', objectFit:'cover', borderRadius:'20px' }}
        />
      ) : (
        <>
          <span style={{ fontSize:'1.5rem' }}>📷</span>
          Photo Upload Karo
        </>
      )}
    </div>
  </label>
  <input
    id="photoInput"
    type="file"
    accept="image/*"
    style={{ display:'none' }}
    onChange={handlePhotoSelect}
  />
</div>
        </div>

        <div className="inp-group">
          <label className="inp-label">Poora Naam *</label>
          <input className="inp" type="text" placeholder="Apna naam likhein" value={form.name} onChange={e => set('name', e.target.value)}/>
        </div>

        <div className="inp-group">
          <label className="inp-label">Mobile Number *</label>
          <input className="inp" type="tel" placeholder="98765 43210" value={form.phone} onChange={e => set('phone', e.target.value)}/>
        </div>

        <div className="inp-group">
          <label className="inp-label">Password (optional)</label>
          <input className="inp" type="password" placeholder="Password (nahi diya toh phone hi password hoga)" value={form.password} onChange={e => set('password', e.target.value)}/>
        </div>

        <div className="inp-group">
          <label className="inp-label">Skill Chuniye *</label>
          <select className="inp" value={form.skill} onChange={e => set('skill', e.target.value)}>
            <option value="">-- Apna kaam chunein --</option>
            {SKILLS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div className="inp-group">
          <label className="inp-label">Anubhav (Saal mein)</label>
          <input className="inp" type="number" placeholder="e.g. 5" value={form.experience} onChange={e => set('experience', e.target.value)}/>
        </div>

        <div className="inp-group">
          <label className="inp-label">Shehar *</label>
          <input className="inp" type="text" placeholder="e.g. Jajpur" value={form.city} onChange={e => set('city', e.target.value)}/>
        </div>

        <div className="inp-group">
          <label className="inp-label">Mohalla / Area</label>
          <input className="inp" type="text" placeholder="Apna area likhein" value={form.area} onChange={e => set('area', e.target.value)}/>
        </div>

        <div className="inp-group">
          <label className="inp-label">Rate Chuniye</label>
          <div className="rate-toggle">
            <div className={`rate-opt ${rateType==='visit'?'on':''}`} onClick={() => setRateType('visit')}>💰 Per Visit</div>
            <div className={`rate-opt ${rateType==='day'?'on':''}`} onClick={() => setRateType('day')}>📅 Per Din</div>
          </div>
          {rateType === 'visit' ? (
            <input className="inp" type="number" placeholder="₹ Per visit rate" value={form.rateVisit} onChange={e => set('rateVisit', e.target.value)}/>
          ) : (
            <input className="inp" type="number" placeholder="₹ Per din rate" value={form.rateDay} onChange={e => set('rateDay', e.target.value)}/>
          )}
        </div>

        <div className="inp-group">
          <label className="inp-label">Apne Baare Mein Likho</label>
          <textarea className="inp" rows={3} placeholder="Hindi ya English mein likhein... kya kaam kartey ho?" value={form.bio} onChange={e => set('bio', e.target.value)} style={{ resize:'none', lineHeight:'1.6' }}/>
        </div>

        <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Ban raha hai...' : 'Profile Banao 🚀'}
        </button>

        <div style={{ textAlign:'center', marginTop:'14px', fontSize:'.78rem', color:'var(--muted)' }}>
          Already account hai? <span style={{ color:'var(--saffron)', fontWeight:'700', cursor:'pointer' }} onClick={() => navigate('/login')}>Login Karo →</span>
        </div>
        <div className="spacer"/>
      </div>
    </div>
  )
}
