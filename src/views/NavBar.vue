<template>
  <!-- 导航栏外层：固定定位、深色背景、毛玻璃效果 -->
  <nav
    class="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-cyan-900/30 shadow-lg shadow-cyan-500/5"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">

        <!-- Logo / 个人标识 -->
        <div class="flex-shrink-0 cursor-pointer group" @click="handleNavigation('/index')">
          <span
            class="font-mono text-xl font-bold text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300"
          >张同学's Coding World</span>
        </div>

        <!-- 桌面端导航菜单 (md及以上屏幕显示) -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-8">
            <a
              v-for="item in navItems"
              :key="item.name"
              href="#"
              @click.prevent="handleNavigation(item.href, item.targetWay)"
              class="font-mono text-sm transition-all duration-300 hover:scale-105 px-3 py-2 rounded-md"
              :class="[
                currentTab === item.name
                  ? 'text-cyan-300 border-b-2 border-cyan-500'
                  : 'text-cyan-100 hover:text-cyan-50 hover:bg-cyan-900/20'
              ]"
            >
              {{ item.name }}
            </a>
          </div>
        </div>

        <!-- 移动端菜单按钮 (md以下屏幕显示) -->
        <div class="-mr-2 flex md:hidden">
          <button
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            type="button"
            class="inline-flex items-center justify-center p-2 rounded-md text-cyan-300 hover:text-cyan-100 hover:bg-cyan-900/30 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            aria-controls="mobile-menu"
            aria-expanded="false"
          >
            <span class="sr-only">打开主菜单</span>
            <!-- 汉堡图标 -->
            <svg
              v-if="!isMobileMenuOpen"
              class="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <!-- 关闭图标 -->
            <svg
              v-else
              class="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- 移动端菜单面板 -->
    <div
      v-show="isMobileMenuOpen"
      class="md:hidden bg-gray-900/95 border-b border-cyan-900/30 backdrop-blur-sm"
      id="mobile-menu"
    >
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
        <a
          v-for="item in navItems"
          :key="item.name"
          :href="item.href"
          :target="item.targetWay"
          @click.prevent="handleNavigation(item.href, item.targetWay)"
          class="font-mono block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
          :class="[
            currentTab === item.name
              ? 'text-cyan-300 bg-cyan-900/30'
              : 'text-cyan-100 hover:text-cyan-50 hover:bg-cyan-900/20'
          ]"
        >
          {{ item.name }}
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router' // 引入 Vue Router

// 初始化路由实例
const router = useRouter()

// 当前选中的导航项
const currentTab = ref('首页')
// 移动端菜单展开状态
const isMobileMenuOpen = ref(false)

// 导航数据：包含内部路由和外部链接
const navItems = [
  {
    name: '首页',
    href: '/index',
    targetWay: '_self'
  },
  {
    name: '关于我',
    href: 'https://859707243.xyz:21347/archives/guan-yu-wo',
    targetWay: '_blank'
  },
  {
    name: '作品集',
    href: 'https://859707243.xyz:21347/',
    targetWay: '_blank'
  }
]

/**
 * 统一处理导航跳转逻辑
 * @param {string} path - 路由路径或外部链接
 * @param {string} target - 打开方式 (_blank 或 _self)
 */
const handleNavigation = (path, target = '_self') => {
  // 关闭移动端菜单
  isMobileMenuOpen.value = false

  // 更新当前选中的导航项
  const currentItem = navItems.find(item => item.href === path || item.href === path.replace(/^\/|\/$/g, ''))
  if (currentItem) {
    currentTab.value = currentItem.name
  }

  // 判断是否为外部链接
  if (path.startsWith('http')) {
    // 外部链接：使用 window.open 或 location.href
    if (target === '_blank') {
      window.open(path, '_blank', 'noopener,noreferrer')
    } else {
      window.location.href = path
    }
  } else {
    // 内部路由：使用 Vue Router
    router.push(path)
  }
}
</script>

<style scoped>
/* 如果需要更精细的自定义样式，可以在这里添加 */
</style>
