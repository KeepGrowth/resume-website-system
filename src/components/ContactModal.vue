<template>
  <!-- 模态框遮罩层 -->
  <div
    v-if="visible"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm transition-opacity"
    @click.self="closeModal"
  >
    <!-- 模态框主体：深色背景 + 绿/蓝边框 -->
    <div class="relative w-full max-w-md rounded-xl border border-emerald-500/30 bg-gray-900 p-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">

      <!-- 关闭按钮 -->
      <button
        @click="closeModal"
        class="absolute right-4 top-4 text-gray-400 hover:text-emerald-400 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- 上方：二维码区域 -->
      <div class="flex flex-col items-center mb-6">
        <div class="h-40 w-40 rounded-lg border-2 border-blue-500/50 bg-white p-2 shadow-lg">
          <!-- 这里可以替换为你真实的二维码图片 -->
          <img src="@/assets/WechatContactCode.png" alt="二维码" class="h-full w-full object-contain" />
        </div>
        <p class="mt-3 text-sm font-mono text-blue-400">使用微信扫码联系我</p>
      </div>

      <!-- 下方：概述与联系方式平铺展示 -->
      <div class="space-y-4">
        <!-- 概述 -->
        <div class="text-center">
          <h3 class="text-xl font-bold text-emerald-400">{{ title }}</h3>
          <p class="mt-1 text-sm text-gray-400">{{ description }}</p>
        </div>

        <!-- 联系方式列表（自由传入） -->
        <div class="grid grid-cols-1 gap-3">
          <div
            v-for="(contact, index) in contacts"
            :key="index"
            @click="copyToClipboard(contact.value)"
            class="flex items-center justify-between rounded-lg border border-gray-700 bg-gray-800/50 px-4 py-3 transition-all hover:border-blue-500/50 hover:bg-gray-800"
          >
            <div

              class="flex items-center space-x-3">
              <!-- 动态图标插槽或默认图标 -->
              <span class="text-xl text-blue-400">{{ contact.icon || '🔗' }}</span>
              <div>
                <p class="text-xs font-medium text-gray-500 uppercase">{{ contact.label }}</p>
                <p class="text-sm font-mono text-gray-200">{{ contact.value }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'
import { ElMessage, ElNotification } from 'element-plus'

// 定义接收的 Props
const props = defineProps({
  visible: { type: Boolean, default: false },      // 控制模态框显示
  title: { type: String, default: '联系开发者' },  // 标题
  description: { type: String, default: '欢迎技术交流与业务合作' }, // 概述
  qrCodeUrl: { type: String, default: 'src/assets/WechatContactCode.png' }, // 二维码链接
  contacts: { type: Array, default: () => [] }     // 联系方式数组 [{ label: '微信', value: 'xxx', icon: '💬' }]
})

// 定义发出的事件
const emit = defineEmits(['update:visible'])

const closeModal = () => {
  emit('update:visible', false)
}

const copyToClipboard = (text) => {
  navigator.clipboard.writeText(text).then(() => {
    ElMessage.success({
      title:'成功',
      message:'复制成功！'
    })
  })
}
</script>
