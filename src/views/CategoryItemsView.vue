<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import CategoryItemModal from '@/components/CategoryItemModal.vue'
import { useCategoryStore } from '@/stores/categories'
import type { Item } from '@/types/item.type'
import CategoryItemCard from '@/components/CategoryItemCard.vue'

const route = useRoute()

const categoryName = computed(() => `Category ${categoryId.value}`)

const showModal = ref(false)

const { refetch, findCategoryById } = useCategoryStore()
const categoryId = computed(() => Number(route.params.id))
const category = computed(() => findCategoryById(categoryId.value))

const items = computed<Item[]>(() => category.value?.items ?? [])

function onCreated() {
  refetch()
  showModal.value = false
}
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white py-12">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-semibold">Items in {{ categoryName }}</h1>
        <div class="flex items-center gap-3">
          <button
            @click="showModal = true"
            class="bg-gray-800 text-center px-5 py-3 cursor-pointer hover:bg-black rounded-lg"
          >
            New Item
            <span class="ml-1 font-extrabold">+</span>
          </button>
          <router-link to="/categories" class="text-sm text-primary-400 hover:underline"
            >Back to categories</router-link
          >
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <CategoryItemCard v-for="item in items" :key="item.id" :item="item" />
      </div>

      <CategoryItemModal
        :visible="showModal"
        :categoryId="categoryId"
        @close="showModal = false"
        @created="onCreated"
      />
    </div>
  </div>
</template>

<style scoped></style>
