<template>
  <div class="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-base font-semibold text-gray-800">{{ title }}</h3>
      <span class="text-xs text-gray-400">{{ subtitle }}</span>
    </div>
    <div class="h-64">
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  subtitle: String
})
</script>
