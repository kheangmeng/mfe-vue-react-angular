<script setup lang="ts">
import { ref, onMounted } from 'vue'
import avatarUser from '../assets/with-mac.png'

const drawer = ref(false)

onMounted(() => {
  if (window.innerWidth < 1024) {
    drawer.value = false
  } else {
    drawer.value = true
  }
})
</script>

<template>
  <v-layout class="rounded rounded-md border">
    <v-app-bar :elevation="2">
      <v-app-bar-nav-icon variant="text" @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
      <v-app-bar-title>
        <span class="cursor-pointer" @click="$router.push('/')">
          <v-icon icon="mdi-volleyball" /> Pro Commerce
        </span>
      </v-app-bar-title>

      <v-btn icon class="mr-2">
        <v-icon icon="mdi-bell" />
      </v-btn>
      <v-menu>
        <template v-slot:activator="{ props }">
          <v-list v-bind="props">
            <v-list-item :prepend-avatar="avatarUser" subtitle="Software Engineer" title="Jonh doe">
            </v-list-item>
          </v-list>
        </template>
        <v-card min-width="150">
          <v-list>
            <v-list-item prepend-icon="mdi-account" title="Profile" disabled> </v-list-item>
          </v-list>
        </v-card>
      </v-menu>
    </v-app-bar>

    <v-navigation-drawer v-model="drawer" :location="$vuetify.display.mobile ? 'left' : undefined">
      <v-list nav>
        <v-list-item
          prepend-icon="mdi-view-dashboard"
          title="Dashboard"
          :variant="$route.name !== 'main-dashboard' ? 'plain' : undefined"
          link
          to="/dashboard"
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-package-variant"
          title="Products"
          link
          to="/dashboard/products"
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-account-group"
          title="Customers"
          link
          to="/dashboard/customers"
          disabled
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-account-multiple-plus"
          title="Subscribes"
          link
          to="/dashboard/subscribes"
          disabled
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-currency-usd"
          title="Payments"
          link
          to="/dashboard/payments"
          disabled
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-chat-outline"
          title="Chats"
          link
          disabled
          to="/dashboard/chats"
        ></v-list-item>
        <v-list-item prepend-icon="mdi-sale" title="Discounts" link disabled></v-list-item>
        <v-list-item prepend-icon="mdi-percent" title="Promotions" link disabled></v-list-item>
        <v-list-item prepend-icon="mdi-shape" title="Categories" link disabled></v-list-item>
        <v-list-item prepend-icon="mdi-truck" title="Suppliers" link disabled></v-list-item>
        <v-list-item prepend-icon="mdi-file-chart" title="Reports" link disabled></v-list-item>
      </v-list>
      <template v-slot:append>
        <v-divider></v-divider>
        <div class="pa-2">
          <v-list-item prepend-icon="mdi-cog" title="Setting" link disabled></v-list-item>
        </div>
      </template>
    </v-navigation-drawer>

    <v-main :class="['d-flex align-center justify-center', $route.name === 'main-dashboard' ? 'bg-red-50' : 'bg-green-50']">
      <v-container style="min-height: 85.5vh">
        <router-view />
      </v-container>
    </v-main>

    <v-footer app class="text-center d-flex flex-column ga-2 py-4" color="black">
      <div>© {{ new Date().getFullYear() }} — <strong>Pro Commerce</strong></div>
    </v-footer>
  </v-layout>
</template>
