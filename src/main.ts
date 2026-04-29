import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initializeTranslations } from './translations'

// Import global styles
import './styles/animations.css'

// Initialize translations
initializeTranslations()

const app = createApp(App)

app.use(router)

app.mount('#app')