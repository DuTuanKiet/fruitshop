<template>
  <AdminLayout>
    <div class="p-6 space-y-6">

      <button
        class="text-sm text-emerald-600 hover:underline"
        @click="router.back()"
      >
        ← Quay lại
      </button>

      <div class="bg-white rounded-2xl shadow p-6 space-y-6">

        <h2 class="text-xl font-bold text-gray-800">
          Chi tiết phản hồi
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p class="text-sm text-gray-500">Khách hàng</p>
            <p class="font-medium">{{ feedback.name }}</p>
          </div>

          <div>
            <p class="text-sm text-gray-500">Email</p>
            <p class="font-medium">{{ feedback.email }}</p>
          </div>

          <div class="md:col-span-2">
            <p class="text-sm text-gray-500">Nội dung</p>
            <p class="font-medium">{{ feedback.message }}</p>
          </div>
        </div>

        <ReplyBox
          v-if="feedback.status === 'pending'"
          @submit="sendReply"
        />

        <div
          v-if="feedback.status === 'replied'"
          class="bg-emerald-50 rounded-xl p-5"
        >
          <p class="text-sm text-gray-500 mb-2">Phản hồi đã gửi</p>
          <p class="font-medium">{{ feedback.reply }}</p>
        </div>

      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import ReplyBox from '../components/ReplyBox.vue'
import feedbackService from '../services/feedback.service'

const route = useRoute()
const router = useRouter()
const feedback = ref({})

onMounted(async () => {
  feedback.value = await feedbackService.getById(route.params.id)
})

const sendReply = async (replyText) => {
  await feedbackService.reply(route.params.id, replyText)
  feedback.value.status = 'replied'
  feedback.value.reply = replyText
}
</script>