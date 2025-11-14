import z from 'zod'

const envSchema = z.object({
  VITE_API_URL: z.url(),
  VITE_STORAGE_URL: z.url(),
})

const parsedEnv = envSchema.safeParse(import.meta.env)

if (!parsedEnv.success) {
  throw new Error(JSON.stringify(parsedEnv.error.issues))
}

export default parsedEnv.data
