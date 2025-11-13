import { z } from 'zod'

export const categorySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(3, 'Description must be at least 3 characters'),
  image: z
    .any()
    .refine((v) => v instanceof File, 'Image is required')
    .refine(
      (v) => v instanceof File && ['image/jpeg', 'image/png'].includes(v.type),
      'Only JPEG/PNG files are allowed',
    )
    .refine((v) => v instanceof File && v.size <= 2048 * 1024, 'Max file size is 2048 KB'),
})

export type CategoryForm = z.infer<typeof categorySchema>
