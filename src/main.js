import { createApp } from 'vue'
// import './style.css'
import App from './App.vue'
import { router } from './routes/routes'
import { store } from './store'

import  'bootstrap/dist/css/bootstrap.min.css'
import  'bootstrap/dist/js/bootstrap.bundle.min.js'
import  'bootstrap-icons/font/bootstrap-icons.css'

// Khôi phục phiên đăng nhập từ localStorage nếu có
store.restoreSession()

createApp(App).use(router).mount('#app')
