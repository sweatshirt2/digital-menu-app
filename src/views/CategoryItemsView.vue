<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import type { Item } from '@/types/item.type'

const route = useRoute()
const categoryId = computed(() => route.params.id)

const categoryName = computed(() => `Category ${categoryId.value}`)

const items = ref<Item[]>([
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white py-12">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-semibold">Items in {{ categoryName }}</h1>
        <router-link to="/categories" class="text-sm text-primary-400 hover:underline"
          >Back to categories</router-link
        >
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div v-for="item in items" :key="item.id" class="p-4 bg-white/5 rounded">
          <div class="font-medium">{{ item.name }}</div>
          <div class="text-sm text-gray-300">{{ item.description }}</div>
          <div class="mt-2 text-sm text-primary-300">{{ item.price }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>