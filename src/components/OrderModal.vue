<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { createOrderSchema, type OrderForm } from '@/schemas/order'
import { useCustomGet } from '@/composables/useCustomGet'
import { useCustomPost } from '@/composables/useCustomPost'
import { useCustomForm } from '@/composables/useCustomForm'
import type { Item } from '@/types/item.type'

const props = defineProps<{ show: boolean }>()
const emit = defineEmits<['close', 'created']>()

const itemsPage = ref(1)
const itemsLimit = ref(1000)
const { data: itemsData, loading: itemsLoading } = useCustomGet<{
  data: (Item & { category: { business_owner_id: string } })[]
}>(`/items?page=${itemsPage.value}&limit=${itemsLimit.value}`, undefined, true)

const itemsMap = ref<Record<number, string | null>>({})

watch(itemsData, () => {
  const map: Record<number, string | null> = {}
  if (itemsData.value?.data) {
    for (const it of itemsData.value.data) {
      map[it.id] = it.category?.business_owner_id ?? null
    }
  }
  itemsMap.value = map
})

const schema = createOrderSchema(itemsMap)

const initialValues = {
  customer_name: '',
  phone: '',
  items: [] as { menu_item_id: number; quantity: number }[],
}

const {
  form,
  errors,
  validate,
  // onSubmit: formSubmit,
  resetForm,
} = useCustomForm<typeof schema>({
  schema,
  initialValues,
  onSubmit: async () => {},
})

const post = useCustomPost<{ message: string }, OrderForm>('/orders')

const availableItems = computed(() => (itemsData.value?.data ?? []) as Item[])

function addItem() {
  const firstId = availableItems.value[0]?.id ?? 0
  form.items.push({ menu_item_id: firstId, quantity: 1 })
}

function removeItem(index: number) {
  form.items.splice(index, 1)
}

function findItem(id: number) {
  return availableItems.value.find((i) => i.id === id) || null
}

function lineTotal(entry: { menu_item_id: number; quantity: number }) {
  const it = findItem(entry.menu_item_id)
  if (!it) return 0
  const base = Number(it.price || 0)
  const tax = base * (Number(it.tax_percentage || 0) / 100)
  const discount = Number(it.discount || 0)
  const perUnit = base + tax - discount
  return perUnit * entry.quantity
}

const total = computed(() => form.items.reduce((sum, e) => sum + lineTotal(e), 0))

async function submit() {
  const ok = validate()
  if (!ok) return
  try {
    await post.mutate(form as OrderForm)
    emit('created')
    close()
  } catch (err) {
    console.error(err)
  }
}

function close() {
  resetForm()
  emit('close')
}
</script>

<template>
  <div v-if="props.show" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
    <div class="w-full max-w-2xl bg-white text-black rounded p-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-medium">Create Order</h2>
        <button @click="close">✕</button>
      </div>

      <div class="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label class="block text-sm">Customer name</label>
          <input v-model="form.customer_name" class="w-full mt-1 p-2 border rounded" />
          <div v-if="errors.customer_name" class="text-sm text-red-600">
            {{ errors.customer_name }}
          </div>
        </div>
        <div>
          <label class="block text-sm">Phone</label>
          <input v-model="form.phone" class="w-full mt-1 p-2 border rounded" />
          <div v-if="errors.phone" class="text-sm text-red-600">{{ errors.phone }}</div>
        </div>
      </div>

      <div class="mb-4">
        <div class="flex items-center justify-between mb-2">
          <div class="font-medium">Items</div>
          <button @click="addItem" class="px-3 py-1 bg-gray-200 rounded">Add item</button>
        </div>

        <div v-if="itemsLoading" class="py-4">Loading items...</div>

        <div v-for="(entry, idx) in form.items" :key="idx" class="flex items-center gap-3 mb-2">
          <select v-model.number="entry.menu_item_id" class="p-2 border rounded flex-1">
            <option v-for="it in availableItems" :key="it.id" :value="it.id">
              {{ it.item_name }}
            </option>
          </select>
          <input
            type="number"
            min="1"
            v-model.number="entry.quantity"
            class="w-20 p-2 border rounded"
          />
          <div class="w-28 text-right">{{ lineTotal(entry).toFixed(2) }}</div>
          <button @click="removeItem(idx)" class="text-red-600 px-2">✕</button>
        </div>

        <div v-if="errors.items" class="text-sm text-red-600">{{ errors.items }}</div>
      </div>

      <div class="flex items-center justify-between mt-6">
        <div class="font-medium">Total: {{ total.toFixed(2) }}</div>
        <div class="flex gap-2">
          <button @click="close" class="px-4 py-2 bg-gray-200 rounded">Cancel</button>
          <button
            @click="submit"
            class="px-4 py-2 bg-blue-600 text-white rounded"
            :disabled="Boolean(post.loading.value)"
          >
            Order
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
