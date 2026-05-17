<template>
  <!-- 轮播主容器：全屏宽度，深色背景，等宽字体 -->
  <div class="relative w-full h-[500px] bg-slate-900 text-slate-200 font-mono overflow-hidden">

    <!-- 背景装饰：模拟代码注释或网格 -->
    <div class="absolute inset-0 opacity-10 pointer-events-none"
         style="background-image: radial-gradient(#64748b 1px, transparent 1px); background-size: 24px 24px;">
    </div>

    <!-- 轮播内容区域 -->
    <transition name="slide-fade" mode="out-in">
      <div
        :key="currentIndex"
        class="absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
      >
        <!-- 个人/角色介绍 -->
        <h2 class="text-emerald-400 text-sm md:text-base mb-3 tracking-[0.2em] uppercase font-medium opacity-90">
          // {{ slides[currentIndex].role }}
        </h2>

        <!-- 核心名字/标题 -->
        <h1
          class="text-4xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] tracking-tight">
          {{ slides[currentIndex].name }}
        </h1>

        <!-- 个人简介 -->
        <p class="text-slate-300 text-base md:text-xl max-w-2xl mb-10 leading-relaxed font-light">
          {{ slides[currentIndex].description }}
        </p>

        <!-- 技术标签（带图标） -->
        <div class="flex flex-wrap justify-center gap-3 mb-12">
        <span
          v-for="tag in slides[currentIndex].tags"
          :key="tag"
          class="flex items-center gap-2 px-4 py-1.5 text-sm border border-slate-600/60 rounded-full bg-slate-800/40 backdrop-blur-sm text-blue-200 hover:border-emerald-400 hover:text-emerald-300 hover:bg-emerald-400/10 transition-all duration-300 cursor-default shadow-sm"
        >
          <!-- 根据标签名匹配对应的图标 -->
          <component :is="getTagIcon(tag)" class="w-4 h-4" />
          {{ tag }}
        </span>
        </div>

        <!-- 三个重点导航按钮 -->
        <div class="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
          <a href="https://github.com/KeepGrowth" target="_blank">
            <button
              class="cursor-pointer px-8 py-3 bg-slate-700/80 hover:bg-slate-600 text-white font-bold rounded-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 flex items-center gap-2 mx-auto">
              <!-- GitHub SVG 图标 -->
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12.5.75C6.146.75 1 5.896 1 12.25c0 5.089 3.292 9.387 7.863 10.91.575.101.79-.244.79-.546 0-.273-.014-1.178-.014-2.142-2.889.532-3.636-.704-3.866-1.35-.13-.331-.69-1.352-1.18-1.625-.402-.216-.977-.748-.014-.762.906-.014 1.553.834 1.769 1.179 1.035 1.74 2.688 1.25 3.349.948.1-.747.402-1.25.733-1.538-2.559-.287-5.232-1.279-5.232-5.678 0-1.25.445-2.285 1.178-3.09-.115-.288-.517-1.467.115-3.048 0 0 .963-.302 3.163 1.179.92-.259 1.897-.388 2.875-.388.977 0 1.955.13 2.875.388 2.2-1.495 3.162-1.179 3.162-1.179.633 1.581.23 2.76.115 3.048.733.805 1.179 1.825 1.179 3.09 0 4.413-2.688 5.39-5.247 5.678.417.36.776 1.05.776 2.128 0 1.538-.014 2.774-.014 3.162 0 .302.216.662.79.547C20.709 21.637 24 17.324 24 12.25 24 5.896 18.854.75 12.5.75Z"></path>
              </svg>
              GitHub
            </button>
          </a>
          <a href="https://gitee.com/zhang-junah" target="_blank">
            <button
              class="cursor-pointer px-8 py-3 bg-slate-700/80 hover:bg-slate-600 text-white font-bold rounded-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 flex items-center gap-2 mx-auto">
              <img src="@/assets/icon/gitee.svg" alt="icon" class="w-5 h-5" />
              Gitee
            </button>
          </a>

          <button
            @click="showModal=true"
            class="cursor-pointer px-8 py-3 bg-slate-700/80 hover:bg-slate-600 text-white font-bold rounded-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 flex items-center gap-2 mx-auto">
            <!-- 在这里插入你的本地图标 -->
            <img src="@/assets/icon/identity_card.svg" alt="icon" class="w-5 h-5" />
            联系方式
          </button>

        </div>
      </div>
    </transition>

    <!-- 轮播控制按钮 (左右切换) -->
    <button @click="prevSlide"
            class="cursor-pointer absolute left-4 top-1/2 -translate-y-1/2 p-2 text-slate-500 hover:text-white transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"
           class="w-8 h-8">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
      </svg>
    </button>
    <button @click="nextSlide"
            class="cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-500 hover:text-white transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"
           class="w-8 h-8">
        <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
      </svg>
    </button>

    <!-- 底部指示器 -->
    <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
      <span
        v-for="(_, index) in slides"
        :key="index"
        @click="currentIndex = index"
        :class="['w-3 h-3 rounded-full cursor-pointer transition-all', currentIndex === index ? 'bg-emerald-500 w-6' : 'bg-slate-600 hover:bg-slate-500']"
      ></span>
    </div>
  </div>
  <contact-modal
    v-model:visible="showModal"
    title="Python开发工程师"
    description="目标是成为Python全栈架构师"
    qr-code-url="你的二维码图片地址.png"
    :contacts="myContacts"
    @close="showModal=false"
  />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// 联系方式模态框
const showModal = ref(false)
const myContacts = ref([
  { label: '微信', value: 'yangfan220916', icon: '💬' },
  { label: 'Email', value: 'zjun2002@outlook.com', icon: '📧' },
  { label: 'GitHub', value: 'https://github.com/KeepGrowth', icon: '🐙' },
  { label: 'Gitee', value: 'https://gitee.com/zhang-junah', icon: '📝' }
])

// 轮播数据配置
const slides = [
  {
    id: 1,
    role: 'Python开发',
    name: '🚀你好，我是张同学',
    description: '致力于构建高性能的Python应用程序，为用户提高工作效率。',
    tags: ['FastApi', 'Vue3', 'Redis', 'Docker', 'Linux']
  },
  {
    id: 1,
    role: 'Python开发',
    name: '你好，我是张同学',
    description: '致力于构建高性能的Python应用程序，为用户提高工作效率。',
    tags: ['FastApi', 'Vue3', 'Redis', 'Docker', 'Linux']
  }
]

const currentIndex = ref(0)
let autoPlayTimer = null

// 切换逻辑
const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % slides.length
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + slides.length) % slides.length
}

// 自动播放与清理
const startAutoPlay = () => {
  autoPlayTimer = setInterval(nextSlide, 10000)
}

const stopAutoPlay = () => {
  if (autoPlayTimer) clearInterval(autoPlayTimer)
}

import {
  Code, Server, Database, Globe, Layout,
  Cpu, Layers, Terminal, Box, Zap
} from 'lucide-vue-next'
import ContactModal from '@/components/ContactModal.vue'


// 简单的图标映射逻辑，你可以根据实际的标签名增加更多映射
const getTagIcon = (tagName) => {
  const lowerName = tagName.toLowerCase()
  const iconMap = {
    'vue': Layout,
    'react': Code,
    'node': Server,
    'js': Terminal,
    'ts': Code,
    'html': Globe,
    'css': Layers,
    'sql': Database,
    'docker': Box,
    'webpack': Cpu,
    'python': Cpu,
    'vite': Zap
  }
  // 如果找不到对应图标，默认返回一个通用图标
  return iconMap[lowerName] || Terminal
}

onMounted(startAutoPlay)
onUnmounted(stopAutoPlay)
</script>

<style scoped>
/* 定义 slide-fade 动画效果 */
.slide-fade-enter-active {
  transition: all 0.5s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.4s ease-in;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.98);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.98);
}
</style>
