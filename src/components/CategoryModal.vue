<script lang="ts" setup>
import { defineProps, defineEmits } from 'vue'
import { categorySchema } from '@/schemas/category'
import { useCustomForm } from '@/composables/useCustomForm'
import { useCustomPost } from '@/composables/useCustomPost'
import type { NewCategory } from '@/types/category.type'

defineProps<{ visible: boolean }>()
const emit = defineEmits<{
  (e: 'close'): void
  (e: 'created', payload: NewCategory): void
}>()

const { mutate } = useCustomPost<
  {
    data: NewCategory
  },
  FormData
>('/categories')

const { form, errors, onSubmit } = useCustomForm<typeof categorySchema>({
  schema: categorySchema,
  initialValues: {
    name: '',
    description: '',
    image: null as unknown as File,
  },
  onSubmit: async (values) => {
    const fd = new FormData()
    fd.append('name', values.name)
    fd.append('description', values.description)
    if (values.image) {
      fd.append('image', values.image)
    }
    try {
      const response = await mutate(fd)
      emit('created', response.data)
      emit('close')
    } catch (err) {
      console.error(err)
      // TODO: handle server-side validation errors
    }
  },
})

function onFileChange(e: Event) {
  const target = e.target as HTMLInputElement | null
  const file = target?.files && target.files[0] ? target.files[0] : undefined
  ;(form as unknown as { image?: File | null }).image = file ?? null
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
      <h3 class="text-lg font-semibold mb-4">Create Category</h3>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="block text-sm mb-1">Name</label>
          <input v-model="form.name" type="text" class="w-full px-3 py-2 rounded bg-white/5" />
          <p v-if="errors.name" class="text-xs text-red-400 mt-1">{{ errors.name }}</p>
        </div>

        <div>
          <label class="block text-sm mb-1">Description</label>
          <textarea
            v-model="form.description"
            class="w-full px-3 py-2 rounded bg-white/5"
            rows="3"
          ></textarea>
          <p v-if="errors.description" class="text-xs text-red-400 mt-1">
            {{ errors.description }}
          </p>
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
