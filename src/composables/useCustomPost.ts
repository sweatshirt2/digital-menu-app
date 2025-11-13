import { ref } from 'vue'
import type { Ref } from 'vue'
import type { AxiosRequestConfig } from 'axios'
import apiClient from '@/api'

export function useCustomPost<TResponse = unknown, TBody = unknown>(
  url: string,
  config?: AxiosRequestConfig,
) {
  const data: Ref<TResponse | null> = ref(null)
  const loading: Ref<boolean | null> = ref(null)
  const error: Ref<Error | null> = ref(null)
  const success: Ref<boolean | null> = ref(null)

  const mutate = async (body: TBody, cfg?: AxiosRequestConfig) => {
    loading.value = true
    error.value = null
    success.value = null
    try {
      const res = await apiClient.post<TResponse>(url, body, { ...(config || {}), ...(cfg || {}) })
      data.value = res.data as TResponse
      success.value = true
      return res.data as TResponse
    } catch (err: unknown) {
      error.value = err instanceof Error ? err : new Error(String(err))
      success.value = false
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    loading,
    error,
    success,
    mutate,
  }
}
