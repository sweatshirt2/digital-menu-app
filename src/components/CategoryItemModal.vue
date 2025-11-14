<script lang="ts" setup>
import { defineProps, defineEmits } from 'vue'
import { itemSchema } from '@/schemas/item'
import { useCustomForm } from '@/composables/useCustomForm'
import { useCustomPost } from '@/composables/useCustomPost'
import type { ItemForm } from '@/schemas/item'

const props = defineProps<{ visible: boolean; categoryId: number }>()
const emit = defineEmits<{
  (e: 'close'): void
  (e: 'created', payload: unknown): void
}>()

const { mutate } = useCustomPost<{ data: unknown }, FormData>('/items')

const { form, errors, onSubmit, resetForm } = useCustomForm<typeof itemSchema>({
  schema: itemSchema,
  initialValues: {
    item_name: '',
    price: 0,
    tax_percentage: 0,
    discount: 0,
    image: undefined as unknown as File | undefined,
  },
  onSubmit: async (values: ItemForm) => {
    const fd = new FormData()
    fd.append('item_name', values.item_name)
    fd.append('price', String(values.price))
    fd.append('tax_percentage', String(values.tax_percentage))
    fd.append('discount', String(values.discount))
    if (values.image) fd.append('image', values.image)

    if (props.categoryId) fd.append('category_id', String(props.categoryId))

    try {
      const response = await mutate(fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      emit('created', response)
      resetForm()
      emit('close')
    } catch (err) {
      console.error('Failed to create item', err)
    }
  },
})

function onFileChange(e: Event) {
  const target = e.target as HTMLInputElement | null
  const file = target?.files && target.files[0] ? target.files[0] : undefined
  ;(form as unknown as ItemForm).image = file ?? undefined
}

function close() {
  emit('close')
}

async function handleSubmit() {
  await onSubmit()
}
</script>

<template>
  <div v-if="visible" class="fixed inset-0 z-40 flex items-center justify-center">
    <div class="absolute inset-0 bg-black/60" @click="close"></div>
    <div class="bg-gray-800 text-white rounded-lg w-full max-w-lg p-6 z-50">
      <h3 class="text-lg font-semibold mb-4">Create Item</h3>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="block text-sm mb-1">Item name</label>
          <input v-model="form.item_name" type="text" class="w-full px-3 py-2 rounded bg-white/5" />
          <p v-if="errors.item_name" class="text-xs text-red-400 mt-1">{{ errors.item_name }}</p>
        </div>

        <div class="grid grid-cols-3 gap-2">
          <div>
            <label class="block text-sm mb-1">Price</label>
            <input
              v-model.number="form.price"
              type="number"
              step="0.01"
              class="w-full px-3 py-2 rounded bg-white/5"
            />
            <p v-if="errors.price" class="text-xs text-red-400 mt-1">{{ errors.price }}</p>
          </div>

          <div>
            <label class="block text-sm mb-1">Tax %</label>
            <input
              v-model.number="form.tax_percentage"
              type="number"
              step="0.01"
              class="w-full px-3 py-2 rounded bg-white/5"
            />
            <p v-if="errors.tax_percentage" class="text-xs text-red-400 mt-1">
              {{ errors.tax_percentage }}
            </p>
          </div>

          <div>
            <label class="block text-sm mb-1">Discount</label>
            <input
              v-model.number="form.discount"
              type="number"
              step="0.01"
              class="w-full px-3 py-2 rounded bg-white/5"
            />
            <p v-if="errors.discount" class="text-xs text-red-400 mt-1">{{ errors.discount }}</p>
          </div>
        </div>

        <div>
          <label class="block text-sm mb-1">Image (jpeg/png, max 2048 KB)</label>
          <input
            type="file"
            accept="image/png, image/jpeg"
            class="text-gray-400 cursor-cell"
            @change="onFileChange"
          />
          <p v-if="errors.image" class="text-xs text-red-400 mt-1">{{ errors.image }}</p>
        </div>

        <div class="flex justify-end gap-2">
          <button type="button" @click="close" class="px-4 py-2 rounded bg-gray-700">Cancel</button>
          <button
            type="submit"
            class="px-4 py-2 rounded bg-primary-600 bg-gray-900 text-center cursor-pointer hover:bg-gray-950"
          >
            Create
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped></style>
