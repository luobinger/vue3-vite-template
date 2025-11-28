import { defineStore } from 'pinia'

// 无需 import { ref } from 'vue'，已自动导入
export const useMainStore = defineStore('main', () => {
  const count = ref(0)
  const increment = () => count.value++
  return { count, increment }
})