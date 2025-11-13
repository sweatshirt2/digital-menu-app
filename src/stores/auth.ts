import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()
  const token = ref(localStorage.getItem('token') || null)

  function setToken(newToken: string | null) {
    token.value = newToken
    if (newToken) {
      localStorage.setItem('token', newToken)
      router.push('/categories')
    } else {
      localStorage.removeItem('token')
      router.push('/login')
    }
  }

  const isAuthenticated = computed(() => !!token.value)

  return { token, setToken, isAuthenticated }
})
