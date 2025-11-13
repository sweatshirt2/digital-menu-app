<script lang="ts" setup>
import { loginSchema } from '@/schemas/auth'
import Card from '@/components/CardElement.vue'
import Input from '@/components/InputElement.vue'
import Button from '@/components/ButtonComponent.vue'
import apiClient from '@/api'
import { useAuthStore } from '@/stores/auth'
import { useCustomForm } from '@/composables/useCustomForm'
import type { ErrLike } from '@/types/auth.type'

const authStore = useAuthStore()

const {
  form,
  errors,
  onSubmit: submitForm,
} = useCustomForm<typeof loginSchema>({
  schema: loginSchema,
  initialValues: {
    phone: '',
    password: '',
  },
  onSubmit: async (values) => {
    try {
      const response = await apiClient.post('/auth/login', values)
      authStore.setToken(response.data.token)
    } catch (err: unknown) {
      const e = err as ErrLike
      if (e.issues && Array.isArray(e.issues)) {
        for (const issue of e.issues) {
          const key = issue.path?.[0] ?? 'form'
          errors[key] = issue.message
        }
      } else if (e.response?.data?.errors) {
        const serverErrors = e.response.data.errors as Record<string, unknown>
        for (const [k, v] of Object.entries(serverErrors)) {
          errors[k] = Array.isArray(v) ? String((v as unknown[])[0]) : String(v)
        }
      } else {
        console.error('Login failed:', err)
        alert('Login failed. Please try again.')
      }
    }
  },
})

const login = submitForm
</script>

<template>
  <div class="mt-36 min-h-36 flex items-center justify-center bg-gray-900">
    <div class="max-w-md w-full space-y-8">
      <Card>
        <template #header> Sign in to your account </template>
        <form class="space-y-6" @submit.prevent="login">
          <Input
            label="Phone"
            name="phone"
            type="tel"
            placeholder="Your phone number"
            v-model="form.phone"
            :error="errors.phone"
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Your password"
            v-model="form.password"
            :error="errors.password"
          />

          <div>
            <Button
              type="submit"
              class="bg-gray-800 text-center px-5 py-3 cursor-pointer hover:bg-gray-900"
            >
              Login
            </Button>
          </div>
        </form>
        <template #footer>
          <div class="text-sm text-center">
            <router-link to="/register" class="font-medium text-primary-500 hover:text-primary-400">
              Don't have an account? Register
            </router-link>
          </div>
        </template>
      </Card>
    </div>
  </div>
</template>

<style scoped></style>