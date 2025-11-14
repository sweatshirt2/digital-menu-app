export type Item = {
  id: number
  item_name: string
  price: number
  tax_percentage: number
  discount: number
  image_url?: string
  category_id: number
  total_price?: number
}
