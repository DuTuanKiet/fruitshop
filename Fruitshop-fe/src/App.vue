<template>
  <Toaster 
    richColors 
    position="top-right"
    expand
    closeButton
  />
  <RouterView />
</template>

<script setup>
import { Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'
</script>