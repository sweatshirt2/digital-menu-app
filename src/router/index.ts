import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { useAuthStore } from '@/stores/auth'

export const routes = [
  {
    path: '/',
    title: 'Home',
    name: 'home',
    component: HomeView,
    meta: { public: true },
  },
  {
    path: '/login',
    title: 'Login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { public: true },
  },
  {
    path: '/register',
    title: 'Register',
    name: 'register',
    component: () => import('@/views/RegisterView.vue'),
    meta: { public: true },
  },
  {
    path: '/categories',
    title: 'Categories',
    name: 'categories',
    component: () => import('@/views/CategoriesView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/categories/:id/items',
    name: 'category-items',
    component: () => import('@/views/CategoryItemsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/items',
    name: 'all-items',
    component: () => import('@/views/AllItemsView.vue'),
    meta: { public: true },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  const meta = to.meta as { requiresAuth?: boolean; public?: boolean }
  if (meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login' }
  }
  if (meta.public && auth.isAuthenticated) {
    return { name: 'categories' }
  }
})

export default router
