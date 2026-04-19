<template>
  <div class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition">
    <div class="text-sm font-medium text-gray-500 mb-1">{{ title }}</div>
    <div class="text-2xl font-bold text-gray-900">{{ value }}</div>
    <div class="text-xs text-gray-400 mt-1">{{ subtitle }}</div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  value: [String, Number],
  subtitle: String
})
</script>
