<template>
 <div class="flex flex-col items-center justify-center h-full">

  <div class="relative w-32 h-32">

   <svg viewBox="0 0 36 36">

    <path
     d="M18 2.0845
        a 15.9155 15.9155 0 0 1 0 31.831
        a 15.9155 15.9155 0 0 1 0 -31.831"
     fill="none"
     stroke="#eee"
     stroke-width="3"
    />

    <path
     :stroke-dasharray="dashArray"
     d="M18 2.0845
        a 15.9155 15.9155 0 0 1 0 31.831
        a 15.9155 15.9155 0 0 1 0 -31.831"
     fill="none"
     stroke="#10b981"
     stroke-width="3"
     stroke-linecap="round"
    />

   </svg>

   <div class="absolute inset-0 flex items-center justify-center text-xl font-bold">
    {{ value }}%
   </div>

  </div>

  <p class="text-sm text-gray-500 mt-2">
   Conversion Rate
  </p>

 </div>
</template>

<script setup>
import { computed } from "vue"

const props = defineProps({
  value: {
    type: Number,
    default: 0
  }
})

const dashArray = computed(() => {
  return `${props.value}, 100`
})
</script>