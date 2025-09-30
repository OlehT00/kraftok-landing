import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // ДОБАВЛЯЕМ ЭТУ СЕКЦИЮ ДЛЯ ПРОКСИ
  server: {
    proxy: {
      // Любой запрос на /api/... будет перенаправлен
      '/api': {
        target: 'http://map.kraftok.pro:8123', // Адрес, куда перенаправлять
        changeOrigin: true, // Обязательно для работы
        rewrite: (path) => path.replace(/^\/api/, ''), // Убираем /api из пути
      },
    }
  }
})