import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api'

export default function WorkerProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [worker, setWorker] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchWorker()
  }, [id])

  const fetchWorker = async () => {
    try {
      const { data } = await api.get(`/workers/${id}`)
      setWorker(data)
    } catch {
      toast.error('Worker nahi mila')
      navigate(-1)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="loader" style={{paddingTop:'40vh'}}><div className="spinner"/></div>
  if (!worker) return null

  const stars = '★'.repeat(Math.round(worker.avgRating || 0)) + '☆'.repeat(5 - Math.round(worker.avgRating || 0))

  return (
    <div style={{ paddingBottom:'20px' }}>
      {/* Hero */}
      <div className="profile-hero">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        <button className="share-btn" onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success('Link copy ho gaya! 📋') }}>⬆</button>

        <div className="profile-avatar-lg">{worker.name[0]}</div>
        <div className="profile-name">{worker.name}</div>
        <div style={{ textAlign:'center' }}>
          <span className="profile-skill-badge">{worker.skill}</span>
        </div>
        <div className="profile-loc">📍 {worker.city}{worker.area ? `, ${worker.area}` : ''}, Odisha</div>
      </div>

      {/* Stats card */}
      <div className="profile-stats-card">
        <div className="pstat"><div className="pstat-num">{worker.avgRating || '—'}</div><div className="pstat-lbl">Rating ⭐</div></div>
        <div className="pstat"><div className="pstat-num">{worker.reviews?.length || 0}</div><div className="pstat-lbl">Reviews</div></div>
        <div className="pstat"><div className="pstat-num">{worker.experience || '—'}</div><div className="pstat-lbl">Saal Exp.</div></div>
      </div>

      {/* Rates */}
      <div className="profile-rates">
        <div className="rate-box">
          <div className="rate-val">₹{worker.rateVisit || '—'}</div>
          <div className="rate-lbl">Per Visit</div>
        </div>
        <div className="rate-box">
          <div className="rate-val">₹{worker.rateDay || '—'}</div>
          <div className="rate-lbl">Per Din</div>
        </div>
        <div className="rate-box">
          <div className="rate-val">{worker.isAvailable ? '✅' : '🔴'}</div>
          <div className="rate-lbl">{worker.isAvailable ? 'Available' : 'Busy'}</div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="profile-actions">
        <button className="btn-call-lg" onClick={() => {
          window.open(`tel:+91${worker.phone}`)
          toast.success('Calling...')
        }}>📞 Call Karo</button>
        <button className="btn-wa-lg" onClick={() => {
          const msg = `Namaste ${worker.name} ji! Aapka KaamMitra profile dekha. Kya aap available hain?`
          window.open(`https://wa.me/91${worker.phone}?text=${encodeURIComponent(msg)}`, '_blank')
        }}>💬 WhatsApp</button>
      </div>

      {/* Bio */}
      <div className="about-section">
        <div className="about-title">Apne Baare Mein</div>
        <div className="about-text">{worker.bio || 'Yeh worker abhi apna bio nahi likha hai.'}</div>
      </div>

      <div className="ornament">✦ ✦ ✦</div>

      {/* Work photos placeholder */}
      <div className="section" style={{ paddingBottom:'14px' }}>
        <div className="about-title" style={{ marginBottom:'10px' }}>📸 Kaam ki Photos</div>
        <div className="photos-grid">
          {['🔧','🚿','🪠','🔩','💧','🏠'].map((icon,i) => (
            <div key={i} className="photo-box">{icon}</div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="section" style={{ paddingBottom:'0' }}>
        <div className="about-title" style={{ marginBottom:'10px' }}>⭐ Customer Reviews</div>
      </div>
      <div className="reviews-list">
        {worker.reviews?.length > 0 ? worker.reviews.map((r, i) => (
          <div key={i} className="review-card">
            <div className="rev-head">
              <div className="rev-name">{r.customer}</div>
              <div className="rev-date">{new Date(r.createdAt).toLocaleDateString('hi-IN')}</div>
            </div>
            <div className="rev-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div>
            <div className="rev-text">{r.comment}</div>
          </div>
        )) : (
          <div className="empty-state" style={{ padding:'20px' }}>
            Abhi koi review nahi hai<br/><small>Pehle customer banein!</small>
          </div>
        )}
      </div>
    </div>
  )
}
