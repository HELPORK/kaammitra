import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const AV_COLORS = ['av-a','av-b','av-c','av-d','av-e','av-f']

export default function WorkerCard({ worker }) {
  const navigate = useNavigate()
  const avClass = AV_COLORS[worker.name.charCodeAt(0) % 6]
  const stars = '★'.repeat(Math.round(worker.avgRating || 0)) + '☆'.repeat(5 - Math.round(worker.avgRating || 0))

  return (
    <div className="w-card" onClick={() => navigate(`/worker/${worker._id}`)}>
      <div className={`avatar ${avClass}`}>
        <div className={`avatar ${avClass}`}>
  {worker.profilePhoto ? (
    <img
      src={worker.profilePhoto}
      alt={worker.name}
      style={{ width:'100%', height:'100%', objectFit:'cover', borderRadius:'16px' }}
    />
  ) : (
    worker.name[0]
  )}
  <div className={`online-dot ${worker.isAvailable ? '' : 'busy-dot'}`}/>
</div>
        <div className={`online-dot ${worker.isAvailable ? '' : 'busy-dot'}`}/>
      </div>

      <div className="w-info">
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div className="w-name">{worker.name}</div>
          <span className={worker.isAvailable ? 'badge-avail' : 'badge-busy'}>
            {worker.isAvailable ? 'Available' : 'Busy'}
          </span>
        </div>

        <div className="w-skill">{worker.skill} · {worker.experience} saal ka experience</div>

        <div className="w-meta">
          <span className="stars">{stars}</span>
          <span className="review-count">{worker.reviews?.length || 0} reviews</span>
          <span className="loc-tag">📍 {worker.city}</span>
        </div>

        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'8px' }}>
          <div className="rate-tag">₹{worker.rateVisit}/visit</div>
        </div>

        <div className="w-actions">
          <button className="btn-call" onClick={e => {
            e.stopPropagation()
            toast.success(`Calling ${worker.name}... 📞`)
          }}>📞 Call</button>
          <button className="btn-wa" onClick={e => {
            e.stopPropagation()
            const msg = `Namaste ${worker.name} ji! Aapka KaamMitra profile dekha. Kya aap available hain?`
            window.open(`https://wa.me/91${worker.phone}?text=${encodeURIComponent(msg)}`, '_blank')
          }}>💬 WhatsApp</button>
        </div>
      </div>
    </div>
  )
}
