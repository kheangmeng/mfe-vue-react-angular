import { createRouter, createWebHistory } from 'vue-router'
import dashboard from './dashboard'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...dashboard],
})

router.beforeEach((to, from, next) => {
  // console.log('vue base::', import.meta.env.BASE_URL)
  // const authStore = useAuthStore()
  // const hasToken = authStore.auth.hasAuthenticated || localStorage.getItem('token')

  // if (to.meta.requiresAuth && !hasToken) {
  //   next({ name: 'login' })
  // } else {
  //   next()
  // }
  next()
})

export default router
