import axios from 'axios'

const api = axios.create({
  baseURL: '/api',  // Vite proxy forwards this to http://localhost:5000/api
  headers: { 'Content-Type': 'application/json' }
})

// Attach token to every request automatically
api.interceptors.request.use(config => {
  const token = localStorage.getItem('km_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401 errors globally
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('km_token')
      localStorage.removeItem('km_user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api
