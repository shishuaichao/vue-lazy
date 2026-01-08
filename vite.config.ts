import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    host: '0.0.0.0', // 监听所有网卡
    port: 5173, // 项目端口，可自定义
    open: true, // 自动打开浏览器（可选）
    cors: true // 允许跨域（解决 IP 访问的跨域问题）
  }
})
