<script lang="ts" setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { routes } from '@/router'

const auth = useAuthStore()
const isAuth = computed(() => auth.isAuthenticated)
const allowedRoutes = computed(() =>
  routes.filter((r) => r.title && (auth.isAuthenticated ? r.meta?.requiresAuth : r.meta?.public)),
)

function logout() {
  auth.setToken(null)
}
</script>

<template>
  <nav class="flex items-center gap-4">
    <RouterLink
      v-for="route in allowedRoutes"
      :to="route.path"
      :key="route.name"
      class="text-sm text-gray-200 hover:text-white"
      >{{ route.title }}</RouterLink
    >
    <button
      v-if="isAuth"
      @click="logout"
      class="bg-gray-800 ml-10 px-5 py-2 text-sm text-center cursor-pointer hover:bg-gray-900 rounded-lg"
    >
      Logout
    </button>
  </nav>
</template>

<style scoped></style>