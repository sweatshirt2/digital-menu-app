import { defineStore } from 'pinia'

export const useItemStore = defineStore<
  'item',
  { items: { name: string; image_url: string; description: string }[] }
>('item', {
  state: () => ({
    items: [],
  }),
  actions: {
    async fetchItems() {
      this.items = [
        {
          name: 'Item 1',
          image_url: 'https://via.placeholder.com/150',
          description: 'This is a description for item 1.',
        },
        {
          name: 'Item 2',
          image_url: 'https://via.placeholder.com/150',
          description: 'This is a description for item 2.',
        },
        {
          name: 'Item 3',
          image_url: 'https://via.placeholder.com/150',
          description: 'This is a description for item 3.',
        },
      ]
    },
  },
})
