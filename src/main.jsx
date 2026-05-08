import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { LanguageProvider } from './context/LanguageContext'

import { registerSW } from 'virtual:pwa-register'

const updateSW = registerSW({
  onNeedRefresh() {
    console.log('PWA: New version available');
    if (confirm('New update available. Reload to update?')) {
      updateSW(true);
    }
  },
  onOfflineReady() {
    console.log('PWA: App is now ready for offline use!');
    alert('App is now ready for offline use!');
  },
  onRegisterError(error) {
    console.error('PWA: Service Worker registration error:', error);
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
