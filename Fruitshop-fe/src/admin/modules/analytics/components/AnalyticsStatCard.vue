<template>
  <div class="bg-white/90 backdrop-blur-xl rounded-2xl p-5 shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
    <p class="text-sm text-gray-500">{{ title }}</p>
    <p class="text-2xl font-semibold text-gray-900 mt-1">
      {{ formatValue(value) }}
    </p>
    <p class="text-xs text-gray-400 mt-1">{{ subtitle }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  value: [Number, String],
  subtitle: String
})

function formatValue(v) {
  if (typeof v === 'number') return v.toLocaleString('vi-VN')
  return v || '0'
}
</script>
