export type Category = {
  id: number
  name: string
  description: string
  image_url?: string
}

export type NewCategory = Omit<Category, 'id'>
