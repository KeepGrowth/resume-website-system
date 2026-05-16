<template>
  <!-- 导航栏外层：固定定位、深色背景、毛玻璃效果 -->
  <nav class="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-cyan-900/30 shadow-lg shadow-cyan-500/5">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">

        <!-- Logo / 个人标识 -->
        <div class="flex-shrink-0 cursor-pointer group">
          <span class="font-mono text-xl font-bold text-cyan-300 group-hover:text-cyan-100 transition-colors duration-300">张同学 /&gt;</span>
        </div>

        <!-- 桌面端导航菜单 (md及以上屏幕显示) -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-8">
            <a
              v-for="item in navItems"
              :key="item.name"
              href="#"
              @click.prevent="currentTab = item.name"
              class="font-mono text-sm transition-all duration-300 hover:scale-105 px-3 py-2 rounded-md"
              :class="[
              currentTab === item.name
                ? 'text-cyan-300 border-b-2 border-cyan-500' // 选中状态：青色高亮
                : 'text-cyan-100 hover:text-cyan-50 hover:bg-cyan-900/20' // 默认状态：柔和青白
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
          href="#"
          @click.prevent="currentTab = item.name; isMobileMenuOpen = false"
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

// 当前选中的导航项
const currentTab = ref('首页')
// 移动端菜单展开状态
const isMobileMenuOpen = ref(false)

// 导航数据
const navItems = [
  { name: '首页' },
  { name: '关于我' },
  { name: '作品集' },
  { name: '联系方式' }
]
</script>

<style scoped>
/* 如果需要更精细的自定义样式，可以在这里添加 */
</style>
