<template>
  <div class="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-6 font-sans">
    <swiper-board />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import SwiperBoard from '@/components/SwiperBoard.vue'

// 核心技术标签数据
const coreTech = ref([
  'Vue 3', 'TypeScript', 'Node.js',
  'Tailwind CSS', 'Docker', '微服务架构'
])

// 导航按钮数据
const navItems = ref([
  { name: '技术博客', link: '#blog', icon: '📝' },
  { name: '项目作品', link: '#projects', icon: '🚀' },
  { name: '关于我', link: '#about', icon: '👨‍💻' },
  { name: '联系方式', link: '#contact', icon: '📧' }
])
</script>

<style scoped>
/* 如果需要额外的自定义动画或样式，可以在这里添加 */
</style>
