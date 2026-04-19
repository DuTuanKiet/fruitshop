<template>
  <div class="flex items-center gap-2 text-gray-700 bg-white/90 backdrop-blur-xl rounded-xl px-3 py-2 shadow-sm">
    <select
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target.value)"
      class="text-sm bg-transparent outline-none text-gray-700"
    >
      <option value="7">7 ngày</option>
      <option value="30">30 ngày</option>
      <option value="90">90 ngày</option>
      <option value="365">1 năm</option>
    </select>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: [String, Number],
    required: true,
  },
})

defineEmits(['update:modelValue'])
</script>
