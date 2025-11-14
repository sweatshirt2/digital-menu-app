import { z } from 'zod'

export const itemSchema = z.object({
  item_name: z.string().min(1, 'Item name is required'),
  price: z.preprocess((v) => Number(v), z.number().nonnegative('Price must be >= 0')),
  tax_percentage: z.preprocess((v) => Number(v), z.number().min(0, 'Tax must be >= 0')),
  discount: z.preprocess((v) => Number(v), z.number().min(0, 'Discount must be >= 0')),
  image: z
    .any()
    .optional()
    .refine((v) => v === null || v instanceof File, 'Image must be a File')
    .refine(
      (v) => v === null || v === undefined || (v instanceof File && ['image/jpeg', 'image/png'].includes(v.type)),
      'Only JPEG/PNG files are allowed',
    )
    .refine((v) => v === null || v === undefined || (v instanceof File && v.size <= 2048 * 1024), 'Max file size is 2048 KB'),
})

export type ItemForm = z.infer<typeof itemSchema>
