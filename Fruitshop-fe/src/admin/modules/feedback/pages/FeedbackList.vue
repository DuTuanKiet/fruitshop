<template>
  <AdminLayout>
    <div class="p-6 space-y-6">

      <div>
        <h2 class="text-2xl font-semibold text-gray-900">
          Phản hồi & Liên hệ
        </h2>
        <p class="text-sm text-gray-500">
          Quản lý các phản hồi từ khách hàng
        </p>
      </div>

      <FeedbackTable
        :feedbacks="feedbacks"
        @view="goDetail"
      />

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import FeedbackTable from '../components/FeedbackTable.vue'
import feedbackService from '../services/feedback.service'

const router = useRouter()
const feedbacks = ref([])

const loadData = async () => {
  feedbacks.value = await feedbackService.getAll()
}

onMounted(loadData)

const goDetail = id => {
  router.push(`/admin/feedback/${id}`)
}
</script>