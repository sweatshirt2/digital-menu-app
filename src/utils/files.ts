import env from '@/env'

export function getImageUrl(url: string) {
  return `${env.VITE_STORAGE_URL}/${url}`
}
