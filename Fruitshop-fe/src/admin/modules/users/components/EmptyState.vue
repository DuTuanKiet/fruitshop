<template>
  <div class="flex flex-col items-center justify-center py-16 text-center">
    <div class="text-5xl mb-4">{{ icon }}</div>
    <h3 class="text-lg font-semibold text-slate-700">{{ title }}</h3>
    <p class="text-sm text-slate-500 mt-1 max-w-md">
      {{ description }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, default: '📭' },
  title: String,
  description: String
})
</script>
