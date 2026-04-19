<template>
  <div
    v-if="modelValue"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
  >
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 space-y-4">
      <h3 class="text-lg font-semibold text-slate-800">
        {{ title }}
      </h3>
      <p class="text-sm text-slate-600">
        {{ message }}
      </p>

      <div class="flex justify-end gap-3 pt-4">
        <button
          class="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
          @click="$emit('update:modelValue', false)"
        >
          Hủy
        </button>
        <button
          class="px-4 py-2 rounded-lg bg-rose-600 text-slate-700 hover:bg-rose-700 transition"
          @click="$emit('confirm')"
        >
          Xác nhận
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: Boolean,
  title: String,
  message: String
})

defineEmits(['update:modelValue', 'confirm'])
</script>
