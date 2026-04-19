<template>
  <div class="space-y-4">
    <div
      v-for="(insight, index) in insights"
      :key="index"
      class="p-4 rounded-xl bg-emerald-50 border border-emerald-100"
    >
      <p class="text-sm font-semibold text-emerald-700">
        {{ insight.title }}
      </p>
      <p class="text-sm text-emerald-600 mt-1">
        {{ insight.description }}
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  insights: {
    type: Array,
    default: () => []
  }
})
</script>
