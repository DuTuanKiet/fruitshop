<template>
  <div class="bg-gray-50 rounded-xl p-5 space-y-4">
    <h3 class="font-semibold text-gray-800">Trả lời khách hàng</h3>

    <textarea
      v-model="localReply"
      rows="4"
      placeholder="Nhập nội dung phản hồi..."
      class="w-full rounded-lg border-gray-300 focus:ring-emerald-500 focus:border-emerald-500"
    />

    <div class="flex justify-end">
      <button
        @click="submitReply"
        class="px-6 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
      >
        Gửi phản hồi
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['submit'])

const localReply = ref('')

const submitReply = () => {
  if (!localReply.value.trim()) {
    alert('Vui lòng nhập nội dung phản hồi')
    return
  }

  emit('submit', localReply.value)
  localReply.value = ''
}
</script>