import { useCustomGet } from '@/composables/useCustomGet'
import type { Category } from '@/types/category.type'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCategoryStore = defineStore('category', () => {
  const page = ref(1)
  const limit = ref(1)

  const updateOffsets = (offsets: { page: number; limit: number }) => {
    page.value = offsets.page
    limit.value = offsets.limit
  }

  const { data, loading, error, refetch } = useCustomGet<{ data: Category[] }>('/categories', {
    params: { page: page.value, limit: limit.value },
  })

  const findCategoryById = (id: number) => {
    return data.value?.data?.find((category) => category.id === id)
  }

  return {
    data: data,
    loading: loading,
    error: error,
    refetch,
    findCategoryById,
    updateOffsets,
  }
})
