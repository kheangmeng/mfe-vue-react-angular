<script setup lang="ts">

const icons = ['mdi-facebook', 'mdi-twitter', 'mdi-linkedin', 'mdi-instagram']
</script>
<template>
  <v-layout class="rounded rounded-md">
    <v-app-bar elevation="1">
      <v-app-bar-title @click="$router.push('/')" class="cursor-pointer">
        <v-icon icon="mdi-volleyball" /> Prod Commerce
      </v-app-bar-title>

      <v-btn
        prepend-icon="mdi-view-dashboard"
        color="primary"
        variant="tonal"
        class="mr-2"
        @click="$router.push('/dashboard')"
      >
        Dashboard
      </v-btn>
    </v-app-bar>

    <v-main class="d-flex align-center justify-center min-h-screen bg-blue-50">
      <v-container>
        <router-view />
      </v-container>
    </v-main>

    <v-footer app class="text-center d-flex flex-column ga-2 bg-blue-50" color="black">
      <div class="d-flex ga-3">
        <v-btn
          v-for="icon in icons"
          :key="icon"
          :icon="icon"
          density="comfortable"
          variant="text"
        ></v-btn>
      </div>

      <v-divider class="my-2" thickness="2" width="50"></v-divider>

      <v-divider></v-divider>

      <div>© {{ new Date().getFullYear() }} — <strong>Prod Commerce</strong></div>
    </v-footer>
  </v-layout>
</template>
