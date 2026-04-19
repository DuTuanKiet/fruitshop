<template>
  <div class="min-h-screen w-full flex flex-col bg-white overflow-x-hidden">
    <AppHeader />

    <!-- Main content area -->
    <main class="flex-1 w-full">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'
</script>
