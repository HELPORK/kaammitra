import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../api'
import WorkerCard from '../components/WorkerCard'

const FILTERS = [
  { label:'Sab', value:'' },
  { label:'✅ Available', value:'available' },
  { label:'🔧 Plumber', value:'Plumber' },
  { label:'⚡ Electrician', value:'Electrician' },
  { label:'🪚 Carpenter', value:'Carpenter' },
  { label:'🍳 Cook', value:'Cook' },
  { label:'❄️ AC Repair', value:'AC Repair' },
  { label:'🎨 Painter', value:'Painter' },
  { label:'🏗️ Mason', value:'Mason' },
  { label:'🚗 Driver', value:'Driver' },
]

export default function Search() {
  const [params] = useSearchParams()
  const [search, setSearch] = useState(params.get('skill') || '')
  const [filter, setFilter] = useState(params.get('skill') || '')
  const [workers, setWorkers] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchWorkers()
  }, [filter])

  const fetchWorkers = async () => {
    setLoading(true)
    try {
      let url = '/workers?'
      if (filter === 'available') url += 'available=true'
      else if (filter) url += `skill=${filter}`
      if (search && filter !== search) url += `&search=${search}`
      const { data } = await api.get(url)
      setWorkers(data)
    } catch {
      setWorkers([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    setFilter('')
    fetchWorkers()
  }

  return (
    <div className="page-wrap">
      {/* Search bar */}
      <div className="search-bar-wrap">
        <div className="search-bar">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Skill ya naam dhundo..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          {search && <span style={{color:'var(--muted)',cursor:'pointer'}} onClick={() => { setSearch(''); setFilter('') }}>✕</span>}
        </div>
      </div>

      {/* Filters */}
      <div className="filter-row">
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={`filter-btn ${filter === f.value ? 'on' : ''}`}
            onClick={() => setFilter(f.value)}
          >{f.label}</button>
        ))}
      </div>

      {/* Results */}
      <div className="section" style={{ paddingTop:'14px' }}>
        {loading ? (
          <div className="loader"><div className="spinner"/></div>
        ) : workers.length > 0 ? (
          <>
            <div style={{ fontSize:'.75rem', color:'var(--muted)', marginBottom:'10px', fontWeight:'600' }}>
              {workers.length} worker{workers.length !== 1 ? 's' : ''} mile
            </div>
            <div className="workers-list">
              {workers.map(w => <WorkerCard key={w._id} worker={w}/>)}
            </div>
          </>
        ) : (
          <div className="empty-state">
            😕 Koi worker nahi mila<br/>
            <small>Dusra skill ya city try karein</small>
          </div>
        )}
      </div>
      <div className="spacer"/>
    </div>
  )
}
