import { createRouter, createWebHistory } from 'vue-router'
import Index from '@/views/Index.vue'
import NavBar from '@/views/NavBar.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'navBar',
      redirect: { name: 'index' }
    },
    {
      path: '/index',
      name: 'index',
      component: () => import('@/views/Index.vue'),
      meta:{title:'张同学的代码世界'}
    }
  ]
})
// 全局前置守卫：每次路由切换前触发
router.beforeEach((to, from, next) => {
  // 如果路由中有 meta.title 就使用，否则使用默认标题
  document.title = to.meta.title || '默认网站标题'
  next()
})
export default router
