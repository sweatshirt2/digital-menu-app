<script setup lang="ts">
import type { Item } from '@/types/item.type'
import QRCode from '@/components/QRCode.vue'
import { getImageUrl } from '@/utils/files'

defineProps<{ item: Item }>()
</script>

<template>
  <div class="p-4 bg-white/5 rounded">
    <div class="flex items-center gap-3 justify-between">
      <div class="flex items-center gap-3">
        <img
          v-if="item.image_url"
          :src="getImageUrl(item.image_url)"
          alt="item"
          class="w-16 h-16 object-cover rounded"
        />
        <div>
          <div class="font-medium">{{ item.item_name }}</div>
          <div class="text-sm text-gray-300">Price: {{ item.price }}</div>
        </div>
      </div>
      <div>
        <QRCode :url="item.category_id.toString()" :code="item.category_id.toString()" />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
