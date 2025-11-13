import axios from 'axios'
import { useAuthStore } from './stores/auth'

const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api',
})

apiClient.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore()
    const token = authStore.token

    if (token && config.url !== '/login' && config.url !== '/register') {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

export default apiClient
