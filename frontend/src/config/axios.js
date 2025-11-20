import axios from 'axios'

// Configure axios base URL
// In development, Vite proxy will handle /api requests
// In production, set VITE_API_URL environment variable
const API_URL = import.meta.env.VITE_API_URL

if (API_URL) {
  axios.defaults.baseURL = API_URL
}

// Add request interceptor for token
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Add response interceptor for error handling
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default axios
