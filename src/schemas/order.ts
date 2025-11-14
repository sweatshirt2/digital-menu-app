import { z } from 'zod'
import type { Ref } from 'vue'

export function createOrderSchema(itemsMapRef: Ref<Record<number, string | null>>) {
  return z
    .object({
      customer_name: z.string().min(1).max(255),
      phone: z
        .string()
        .min(1)
        .max(20)
        .regex(/^[0-9\-\+\s\(\)]+$/),
      items: z
        .array(
          z.object({
            menu_item_id: z.number().int().positive(),
            quantity: z.number().int().min(1),
          }),
        )
        .min(1),
    })
    .refine(
      (val) => {
        if (!val.items || val.items.length === 0) return false
        const map = itemsMapRef.value || {}
        const owners = val.items.map((it) => map[it.menu_item_id] ?? null)
        const first = owners[0]
        return owners.every((o) => o === first && o !== null)
      },
      { message: 'All items must belong to the same business owner' },
    )
}

export type OrderForm = z.infer<ReturnType<typeof createOrderSchema>>
