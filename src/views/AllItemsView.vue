<script lang="ts" setup>
import { ref, watchEffect } from 'vue'
import apiClient from '@/api'
import ItemCard from '@/components/ItemCard.vue'
import { useCustomGet } from '@/composables/useCustomGet'
import type { Item } from '@/types/item.type'

type Paginator<T> = {
  data: T[]
  current_page: number
  last_page: number
  next_page_url: string | null
  prev_page_url: string | null
}

const page = ref(1)
const limit = ref(10)

const { data, loading, error } = useCustomGet<Paginator<Item>>(
  `/items?page=${page.value}&limit=${limit.value}`,
  undefined,
  true,
)

const payload = ref<Paginator<Item> | null>(null)

watchEffect(() => {
  if (data.value) payload.value = data.value
})

async function goNext() {
  if (!payload.value?.next_page_url) return
  const res = await apiClient.get<Paginator<Item>>(payload.value.next_page_url)
  payload.value = res.data
}

async function goPrev() {
  if (!payload.value?.prev_page_url) return
  const res = await apiClient.get<Paginator<Item>>(payload.value.prev_page_url)
  payload.value = res.data
}
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white py-12">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-semibold">All Items</h1>
      </div>

      <div v-if="loading || error" class="grid w-full my-40 place-items-center">
        <div v-if="loading" class="animate-spin">Loading...</div>
        <div v-if="error" class="flex w-full my-10 mx-auto">Error loading items</div>
      </div>

      <div v-if="payload" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ItemCard v-for="item in payload.data" :key="item.id" :item="item" />
      </div>

      <div v-if="payload" class="flex items-center justify-between mt-6">
        <button
          :disabled="!payload.prev_page_url"
          @click="goPrev"
          class="px-4 py-2 bg-gray-800 rounded"
        >
          Previous
        </button>
        <div>Page {{ payload.current_page }} / {{ payload.last_page }}</div>
        <button
          :disabled="!payload.next_page_url"
          @click="goNext"
          class="px-4 py-2 bg-gray-800 rounded"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
