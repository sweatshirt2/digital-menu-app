<script lang="ts" setup>
import { ref } from 'vue'
import CategoryModal from '@/components/CategoryModal.vue'
import CategoryItemComponent from '@/components/CategoryItemComponent.vue'
import type { Category, NewCategory } from '@/types/category.type'

const categories = ref<Category[]>([
  {
    id: 1,
    name: 'Beverages',
    description: 'Drinks and refreshments',
    image_url: 'https://via.placeholder.com/150',
  },
  {
    id: 2,
    name: 'Desserts',
    description: 'Sweet treats',
    image_url: 'https://via.placeholder.com/150',
  },
  {
    id: 3,
    name: 'Main Dishes',
    description: 'Hearty mains',
    image_url: 'https://via.placeholder.com/150',
  },
])
const showModal = ref(false)

function openModal() {
  showModal.value = true
}

function onCreated(payload: NewCategory) {
  categories.value.push({
    id: Date.now(),
    name: payload.name,
    description: payload.description,
    image_url: payload.image_url,
  })
}
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white py-12">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-semibold">Categories</h1>
        <div class="flex items-center gap-3">
          <button
            @click="openModal"
            class="bg-gray-800 text-center px-5 py-3 cursor-pointer hover:bg-black rounded-lg"
          >
            New Category
            <span class="ml-1 font-extrabold">+</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <CategoryItemComponent
          v-for="category in categories"
          :key="category.id"
          :category="category"
        />
      </div>
      <CategoryModal :visible="showModal" @close="showModal = false" @created="onCreated" />
    </div>
  </div>
</template>

<style scoped></style>