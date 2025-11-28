import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
// import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { viteMockServe } from 'vite-plugin-mock'

export default defineConfig(({ command }) => {
  return {
    plugins: [
      vue(),
      // 1. 自动导入 Vue, Pinia, Router 和 Element Plus 的 API (如 ElMessage)
      AutoImport({
        imports: ['vue', 'vue-router', 'pinia'],
        dts: 'src/auto-imports.d.ts',
      }),
      // 2. 自动注册组件 (src/components 下的组件 + Element Plus 组件)
      Components({
        dts: 'src/components.d.ts',
      }),
      // 3. Mock 服务
      viteMockServe({
        mockPath: 'mock',
        enable: command === 'serve',
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          // 这里可以引入全局 mixin.scss 或 variables.scss
          // additionalData: `@use "@/assets/styles/variables.scss" as *;`
        }
      }
    }
  }
})