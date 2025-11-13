<script lang="ts" setup>
import type { Category } from '@/types/category.type'
defineProps<{ category: Category }>()
</script>

<template>
  <div class="flex flex-col items-center justify-center">
    <router-link
      :key="category.id"
      :to="`/categories/${category.id}/items`"
      class="block p-4 bg-white/5 rounded hover:bg-white/10"
    >
      <div class="mb-4">
        <img
          v-if="category.image_url"
          :src="category.image_url"
          alt="Item Image"
          class="w-32 h-32 object-cover rounded-lg"
        />
      </div>
      <div class="text-center">
        <h3 class="font-medium">{{ category.name }}</h3>
        <p class="text-sm text-gray-300">{{ category.description }}</p>
      </div>
    </router-link>
  </div>
</template>

<style scoped></style>