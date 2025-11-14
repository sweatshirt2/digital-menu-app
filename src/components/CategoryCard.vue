<script lang="ts" setup>
import type { Category } from '@/types/category.type'
import { getImageUrl } from '@/utils/files'
import QRCode from '@/components/QRCode.vue'

const props = defineProps<{ category: Category }>()

const backgroundStyle =
  props.category && props.category.image_url
    ? {
        backgroundImage: `url(${getImageUrl(props.category.image_url)})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : undefined
</script>

<template>
  <div class="flex flex-col items-center justify-center">
    <router-link
      :key="category.id"
      :to="`/categories/${category.id}/items`"
      class="block p-4 bg-white/5 rounded hover:bg-white/10 w-full h-full overflow-hidden"
      :style="category.image_url ? backgroundStyle : undefined"
    >
      <div class="mb-4">
        <div v-if="category.image_url" class="w-full h-40 rounded-lg bg-gray-700/20"></div>
      </div>
      <div class="grid place-items-center bg-gray-800/80 p-4 gap-4 rounded">
        <QRCode :url="category.id.toString()" :code="category.id.toString()" />
        <div class="text-center">
          <h3 class="font-medium">{{ category.name }}</h3>
          <p class="text-sm text-gray-300">{{ category.description }}</p>
        </div>
      </div>
    </router-link>
  </div>
</template>

<style scoped></style>
