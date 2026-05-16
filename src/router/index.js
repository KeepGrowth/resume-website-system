import { createRouter, createWebHistory } from 'vue-router'
import Index from '@/views/Index.vue'
import NavBar from '@/views/NavBar.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'navBar',
      component: NavBar
    },
    {
      path: '/index',
      name: 'index',
      component: Index
    }
  ]
})

export default router
