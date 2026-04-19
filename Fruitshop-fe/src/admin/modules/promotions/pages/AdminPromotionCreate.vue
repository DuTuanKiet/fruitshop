<template>
  <AdminLayout>
    <div class="p-6 max-w-5xl mx-auto space-y-8">

      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-semibold text-gray-800">
            Thêm khuyến mãi
          </h2>
          <p class="text-sm text-gray-500 mt-1">
            Tạo chương trình khuyến mãi mới
          </p>
        </div>

        <router-link
          to="/admin/promotions"
          class="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700">
          ← Quay lại
        </router-link>
      </div>

      <!-- Form -->
      <PromotionForm
        :modelValue="form"
        :loading="loading"
        @submit="createPromotion"
        @cancel="router.push('/admin/promotions')"
      />

    </div>
  </AdminLayout>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import PromotionForm from '../components/PromotionForm.vue'
import promotionService from '../services/promotion.service'

const router = useRouter()
const loading = ref(false)

const form = reactive({
  title: '',
  excerpt: '',
  content: '',
  image: '',
  status: 'Đã xuất bản',
  publishedAt: '',
  isFeatured: false
})

const createPromotion = async (data) => {
  try {
    loading.value = true

    const formData = new FormData()

    formData.append('title', data.title)
    formData.append('excerpt', data.excerpt)
    formData.append('content', data.content || '')
    formData.append('status', data.status)
    formData.append('publishedAt', data.publishedAt || '')
    formData.append('isFeatured', data.isFeatured ? 'true' : 'false')

    if (data.imageFile) {
      formData.append('image', data.imageFile)
    }

    await promotionService.create(formData)

    router.push('/admin/promotions')
  } catch (err) {
    console.error('Create promotion error:', err.response?.data || err)
    alert('Tạo khuyến mãi thất bại')
  } finally {
    loading.value = false
  }
}
</script>
