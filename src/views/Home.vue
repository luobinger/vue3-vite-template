<template>
  <div class="app-container">
    <el-card class="box-card">
      <template #header>
        <div class="card-header">
          <span>🚀 Vue3 Enterprise Template</span>
        </div>
      </template>

      <!-- Pinia 测试 -->
      <div class="section">
        <h3>Pinia & Element Plus</h3>
        <el-button type="primary" @click="store.increment">
          Count: {{ store.count }}
        </el-button>
        <el-button type="success" @click="openMsg">
          测试 ElMessage
        </el-button>
      </div>

      <!-- Icon 测试 -->
      <div class="section">
        <h3>Icons</h3>
        <el-icon :size="20"><Edit /></el-icon>
        <el-icon :size="20"><Share /></el-icon>
        <el-icon :size="20"><Delete /></el-icon>
      </div>

      <!-- Mock 测试 -->
      <div class="section">
        <h3>Mock Data</h3>
        <p v-if="userInfo">User: {{ userInfo.name }}</p>
        <el-button @click="fetchUser" :loading="loading">获取 Mock 数据</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useMainStore } from '@/store'
import { ElMessage, ElMessageBox } from 'element-plus'

// 1. 自动导入了 ref, onMounted
// 2. 自动导入了 Element Plus 组件 (el-button, el-card)
// 3. 自动导入了 ElMessage

const store = useMainStore()
const loading = ref(false)
const userInfo = ref<any>(null)

const openMsg = () => {
  ElMessage.success('全局导入配置成功！')
}

const fetchUser = async () => {
  loading.value = true
  try {
    // 实际项目中建议封装 axios，这里直接用 fetch 演示 Mock 拦截
    const res = await fetch('/api/user/info')
    const data = await res.json()
    userInfo.value = data.data
    ElMessage.success('Mock 数据获取成功')
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
/* Sass 测试 */
$primary-color: #409EFF;

.app-container {
  display: flex;
  justify-content: center;
  padding-top: 50px;

  .box-card {
    width: 480px;
  }

  .section {
    margin-bottom: 20px;
    border-bottom: 1px dashed #eee;
    padding-bottom: 10px;
    
    h3 {
      color: $primary-color;
      font-size: 16px;
    }
  }
}
</style>