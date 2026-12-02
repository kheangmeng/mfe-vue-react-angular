import './style.css'
import '@mdi/font/css/materialdesignicons.css'
import { createApp, reactive, h } from 'vue'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { createPinia } from 'pinia'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import routers from './routers'
import App from './App.vue'

/**
 * Same mount contract as the React remote:
 *   mount(el, props) -> { update(props), unmount() }
 */
export function mount(el, props = {}) {
  console.log('vue basess:', import.meta.env.BASE_PATH, import.meta.env.NODE_ENV)
  const state = reactive({ ...props })
  const vuetify = createVuetify({
    components,
    directives,
    icons: { defaultSet: 'mdi' },
  })
  const app = createApp({ render: () => h(App, state) })
  app.use(createPinia())
  app.use(vuetify)
  app.use(routers)
  app.mount(el)
  return {
    update: (p) => Object.assign(state, p),
    unmount: () => app.unmount(),
  }
}
