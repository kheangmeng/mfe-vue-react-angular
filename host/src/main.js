import './index.css';
import '@mdi/font/css/materialdesignicons.css'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import App from './App.vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import GuestLayout from '@/layouts/GuestLayout.vue'
import Home from './components/Home.vue'
import Dashboard from './components/Dashboard.vue'
import RemoteMount from './components/RemoteMount.vue'
import { h } from 'vue'

// Dynamic imports are resolved by Module Federation AT RUNTIME
const ReactProducts = {
  render: () =>
    h(RemoteMount, {
      loader: () => import('remote_react/mount'),
      appProps: { user: 'Alice' },
    }),
}
const VueDashboardProduct = {
  render: () =>
    h(RemoteMount, {
      loader: () => import('remote_vue/mount'),
      appProps: { user: 'Alice' },
    }),
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: GuestLayout,
      children: [
        { path: '/', component: ReactProducts },
      ]
    },
    { 
      path: '/products',
      name: 'publish-products',
      component: ReactProducts,
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardLayout,
      children: [
        { path: '', name: 'main-dashboard', component: Dashboard },
        { path: 'products', component: VueDashboardProduct },
      ]
    },
  ],
})

const vuetify = createVuetify({
  components,
  directives,
  icons: { defaultSet: 'mdi' },
})

createApp(App)
  .use(router)
  .use(vuetify)
  .mount('#app')
