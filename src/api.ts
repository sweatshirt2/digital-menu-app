import axios from 'axios'
import { useAuthStore } from './stores/auth'
import env from '@/env'

const apiClient = axios.create({
  baseURL: env.VITE_API_URL,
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

apiClient.interceptors.response.use((response) => {
  const authStore = useAuthStore()
  if (response.status === 401) {
    authStore.setToken(null)
  }

  return response
})

export default apiClient
