<script lang="ts" setup>
import { defineProps, defineEmits } from 'vue'

defineProps<{
  label?: string
  name: string
  modelValue?: string | number
  error?: string
  type?: string
  placeholder?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()

function onInput(e: Event) {
  const target = e.target as HTMLInputElement | null
  if (!target) return
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="flex flex-col">
    <label v-if="label" :for="name" class="text-sm mb-1 text-gray-300">{{ label }}</label>
    <input
      :id="name"
      :name="name"
      :type="type"
      :placeholder="placeholder"
      class="px-3 py-2 rounded bg-white/5 text-white border border-transparent focus:border-primary-500"
      :value="modelValue"
      @input="onInput"
    />
    <p v-if="error" class="text-xs text-red-400 mt-1">{{ error }}</p>
  </div>
</template>

<style scoped>
input {
  outline: none;
}
</style>