<script lang="ts" setup>
import { ref } from 'vue'
import CategoryModal from '@/components/CategoryModal.vue'
import CategoryItemComponent from '@/components/CategoryCard.vue'
import IconSpin from '@/components/icons/IconSpin.vue'
import { useCategoryStore } from '@/stores/categories'
import { storeToRefs } from 'pinia'

const showModal = ref(false)

const categoryStore = useCategoryStore()
const { data, loading, error } = storeToRefs(categoryStore)

function openModal() {
  showModal.value = true
}

function onCreated() {
  categoryStore.refetch()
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

      <div v-if="loading || error" class="grid w-full my-40 place-items-center">
        <IconSpin v-if="loading" class="animate-spin" />
        <div v-if="error" class="flex w-full my-10 mx-auto">Error getting categories...</div>
      </div>
      <div v-if="data" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <CategoryItemComponent
          v-for="category in data.data"
          :key="category.id"
          :category="category"
        />
      </div>
      <CategoryModal :visible="showModal" @close="showModal = false" @created="onCreated" />
    </div>
  </div>
</template>

<style scoped></style>
