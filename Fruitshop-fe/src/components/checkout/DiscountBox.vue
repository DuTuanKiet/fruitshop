<template>
  <div class="bg-white rounded-3xl shadow-xl p-6 space-y-4">
    <h3 class="text-lg font-semibold text-gray-900">Mã giảm giá</h3>

    <div class="flex gap-3">
      <input v-model="code" type="text" placeholder="Nhập mã giảm giá"
        class="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition" />
      <button @click="apply"
        class="px-6 py-3 rounded-xl bg-emerald-600 text-black font-semibold shadow hover:bg-emerald-700 transition">
        Áp dụng
      </button>
    </div>

    <p v-if="message" class="text-sm text-emerald-600">{{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const emit = defineEmits(['apply'])

const code = ref('')
const message = ref('')

function apply() {
  if (!code.value) return
  emit('apply', code.value)
  message.value = `Đã áp dụng mã "${code.value}"`
}
</script>
