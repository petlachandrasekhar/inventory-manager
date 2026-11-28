import axios from 'axios'

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim()
  || 'https://inventory-manager-i9al.onrender.com'
const apiOrigin = configuredApiUrl.replace(/\/+$/, '').replace(/\/api$/i, '')

const api = axios.create({
  baseURL: `${apiOrigin}/api`,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('inventory_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export default api