<script lang="ts" setup>
import type { Item } from '@/types/item.type'
import { getImageUrl } from '@/utils/files'
import { computed } from 'vue'
const props = defineProps<{ item: Item }>()

const imageUrl = computed(() => props.item.image_url && getImageUrl(props.item.image_url))
</script>

<template>
  <div class="p-4 bg-white/5 rounded">
    <div class="flex items-center gap-3">
      <img v-if="imageUrl" :src="imageUrl" alt="item" class="w-16 h-16 object-cover rounded" />
      <div>
        <div class="font-medium">{{ item.item_name }}</div>
        <div class="text-sm text-gray-300">
          Tax: {{ item.tax_percentage }}% • Discount: {{ item.discount }}
        </div>
      </div>
    </div>
    <div class="mt-2 text-sm text-primary-300">
      Price: {{ item.price }} • Total: {{ item.total_price ?? '-' }}
    </div>
  </div>
</template>

<style scoped></style>
