<script setup>
import { RouterView } from 'vue-router';
import Template from './layouts/Template.vue';
</script>

<template>
  <Template>
    <RouterView />
  </Template>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>