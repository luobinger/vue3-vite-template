import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'

// 1. 引入 Element Plus 完整库
import ElementPlus from 'element-plus'
// 2. 引入 Element Plus 完整样式
import 'element-plus/dist/index.css'
// 3. 引入图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import './style.css'

const app = createApp(App)

// 4. 注册所有图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(router)
app.use(createPinia())

// 5. 使用 Element Plus 插件
app.use(ElementPlus, { size: 'default', zIndex: 3000 })

app.mount('#app')