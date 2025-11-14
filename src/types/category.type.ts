import type { Item } from './item.type'

export type Category = {
  id: number
  name: string
  description?: string
  image_url?: string
  business_owner_id?: string
  items?: Item[]
}

export type NewCategory = Omit<Category, 'id'>
