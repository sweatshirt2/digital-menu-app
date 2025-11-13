<script lang="ts" setup>
import { registerSchema } from '@/schemas/auth'
import Card from '@/components/CardElement.vue'
import Input from '@/components/InputElement.vue'
import Button from '@/components/ButtonComponent.vue'
import apiClient from '../api'
import { useAuthStore } from '../stores/auth'
import { useCustomForm } from '../composables/useCustomForm'
import type { ErrLike } from '@/types/auth.type'

const authStore = useAuthStore()

const {
  form,
  errors,
  onSubmit: submitForm,
} = useCustomForm<typeof registerSchema>({
  schema: registerSchema,
  initialValues: {
    name: '',
    email: '',
    phone: '',
    password: '',
    passwordConfirmation: '',
    businessName: '',
    tin: '',
  },
  onSubmit: async (values) => {
    try {
      const response = await apiClient.post('/auth/register', values)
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
        console.error('Registration failed:', err)
        alert('Registration failed. Please try again.')
      }
    }
  },
})

const register = submitForm
</script>

<template>
  <div class="mt-16 flex items-center justify-center bg-gray-900">
    <div class="max-w-md w-full space-y-8">
      <Card>
        <template #header> Create a new account </template>
        <form class="space-y-6" @submit.prevent="register">
          <div class="grid grid-cols-2 gap-4">
            <Input
              label="Name"
              name="name"
              placeholder="Your name"
              v-model="form.name"
              :error="errors.name"
            />
            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="Your email"
              v-model="form.email"
              :error="errors.email"
            />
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
            <Input
              label="Confirm Password"
              name="passwordConfirmation"
              type="password"
              placeholder="Confirm your password"
              v-model="form.passwordConfirmation"
              :error="errors.passwordConfirmation"
            />
            <Input
              label="Business Name"
              name="businessName"
              placeholder="Your business name"
              v-model="form.businessName"
              :error="errors.businessName"
            />
            <Input
              label="TIN"
              name="tin"
              placeholder="Your TIN"
              v-model="form.tin"
              :error="errors.tin"
            />
          </div>

          <div>
            <Button
              type="submit"
              class="bg-gray-800 text-center px-5 py-3 cursor-pointer hover:bg-gray-900"
            >
              Register
            </Button>
          </div>
        </form>
        <template #footer>
          <div class="text-sm text-center">
            <router-link to="/login" class="font-medium text-primary-500 hover:text-primary-400">
              Already have an account? Login
            </router-link>
          </div>
        </template>
      </Card>
    </div>
  </div>
</template>

<style scoped></style>