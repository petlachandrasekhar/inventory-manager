import axios from 'axios'

const productionApiUrl = 'https://inventory-manager-i9al.onrender.com'
const configuredApiUrl = import.meta.env.VITE_API_URL?.trim()
const apiUrl = import.meta.env.PROD
  ? productionApiUrl
  : configuredApiUrl || 'http://localhost:5000'
const apiOrigin = apiUrl.replace(/\/+$/, '').replace(/\/api$/i, '')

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