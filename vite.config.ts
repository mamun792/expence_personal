import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Allow access from network
    port: 5173,
    strictPort: false,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'chart-vendor': ['recharts'],
          'icons-vendor': ['lucide-react'],
          'state-vendor': ['zustand'],
          
          // Feature chunks
          'auth': [
            './src/pages/auth/Login.tsx',
            './src/pages/auth/Register.tsx',
            './src/pages/auth/ForgotPassword.tsx',
          ],
          'settings': [
            './src/pages/Settings.tsx',
            './src/pages/settings/SMSAutoCaptureSettings.tsx',
            './src/pages/settings/AutoCategorizationSettings.tsx',
            './src/pages/settings/SalaryDetectionSettings.tsx',
            './src/pages/settings/BankAccountsSettings.tsx',
            './src/pages/settings/ConnectBank.tsx',
            './src/pages/settings/SettingsAutomation.tsx',
          ],
          'reports': [
            './src/pages/Reports.tsx',
            './src/pages/Categories.tsx',
          ],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
})
