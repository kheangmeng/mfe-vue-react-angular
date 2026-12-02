<script setup>
import RemoteMount from './RemoteMount.vue'
const loadAngular = () => import('remote_angular/mount')
</script>

<template>
  <div class="mt-20"><RemoteMount :loader="loadAngular" :app-props="{ user: 'Alice' }" /></div>
</template>

