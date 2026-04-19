<template>
  <div class="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-all duration-300">
    <p class="text-xs font-medium uppercase tracking-wide text-slate-500 mb-2">
      {{ label }}
    </p>
    <p class="text-sm font-semibold text-slate-900">
      {{ value }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: String
})
</script>
