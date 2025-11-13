import { defineStore } from 'pinia'
import apiClient from '../api'

export const useCategoryStore = defineStore<
  'category',
  {
    categories: {
      id: number
      name: string
      items: {
        item_name: string
        category_id: number
        price: number
        tax_percentage: number
        discount: number
        image_url: string
      }[]
    }[]
  }
>('category', {
  state: () => ({
    categories: [],
  }),
  actions: {
    async fetchCategories() {
      try {
        const response = await apiClient.get('/categories')
        this.categories = response.data
      } catch (error) {
        console.error('Error fetching categories:', error)
        this.categories = [
          {
            id: 1,
            name: 'Category 1',
            items: [
              {
                item_name: 'Item 1.1',
                category_id: 1,
                price: 10.0,
                tax_percentage: 5,
                discount: 0,
                image_url: 'https://via.placeholder.com/150',
              },
              {
                item_name: 'Item 1.2',
                category_id: 1,
                price: 12.5,
                tax_percentage: 5,
                discount: 2,
                image_url: 'https://via.placeholder.com/150',
              },
            ],
          },
          {
            id: 2,
            name: 'Category 2',
            items: [
              {
                item_name: 'Item 2.1',
                category_id: 2,
                price: 8.0,
                tax_percentage: 10,
                discount: 0,
                image_url: 'https://via.placeholder.com/150',
              },
            ],
          },
        ]
      }
    },
  },
})
