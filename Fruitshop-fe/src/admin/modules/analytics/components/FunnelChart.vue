<template>
  <div class="space-y-4">
    <div v-for="(step, index) in data" :key="index">
      <div class="flex justify-between text-sm mb-1">
        <span class="text-gray-600">{{ step.label }}</span>
        <span class="font-medium text-gray-800">{{ step.value.toLocaleString('vi-VN') }}</span>
      </div>
      <div class="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          class="h-full bg-emerald-500 rounded-full transition-all duration-500"
          :style="{ width: step.percent + '%' }"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  data: {
    type: Array,
    default: () => []
  }
})
</script>
