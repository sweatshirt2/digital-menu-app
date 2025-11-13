import { ref } from 'vue'
import type { Ref } from 'vue'
import type { AxiosRequestConfig } from 'axios'
import apiClient from '@/api'

export function useCustomGet<T = unknown>(url: string, config?: AxiosRequestConfig, auto = true) {
  const data: Ref<T | null> = ref(null)
  const loading: Ref<boolean | null> = ref(auto ? true : null)
  const error: Ref<Error | null> = ref(null)
  const success: Ref<boolean | null> = ref(null)

  const fetch = async () => {
    loading.value = true
    error.value = null
    success.value = null
    try {
      const res = await apiClient.get<T>(url, config)
      data.value = res.data as T
      success.value = true
      return res.data as T
    } catch (err: unknown) {
      error.value = err instanceof Error ? err : new Error(String(err))
      success.value = false
      throw err
    } finally {
      loading.value = false
    }
  }

  if (auto) {
    void fetch()
  }

  return {
    data,
    loading,
    error,
    success,
    refetch: fetch,
  }
}
