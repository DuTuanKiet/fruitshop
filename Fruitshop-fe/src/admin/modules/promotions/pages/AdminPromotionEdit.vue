<template>
  <AdminLayout>
    <div class="space-y-6">
      
      <!-- Header -->
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-semibold">
          Chỉnh sửa khuyến mãi
        </h2>

        <button
          @click="goBack"
          class="px-4 py-2 rounded-lg border hover:bg-gray-100"
        >
          ← Quay về
        </button>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-gray-500">
        Đang tải dữ liệu...
      </div>

      <!-- Form -->
      <PromotionForm
        v-else-if="promotion"
        :promotion="promotion"
        :loading="submitting"
        @submit="handleSubmit"
        @cancel="goBack"
      />

      <!-- Not found -->
      <div v-else class="text-red-500">
        Không tìm thấy khuyến mãi.
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import PromotionForm from '../components/PromotionForm.vue'
import promotionService from '../services/promotion.service'

const router = useRouter()
const route = useRoute()

const promotion = ref(null)
const loading = ref(false)
const submitting = ref(false)

const fetchPromotion = async (id) => {
  if (!id) return

  try {
    loading.value = true
    const res = await promotionService.getById(id)

    promotion.value = res?.data || res

  } catch (err) {
    console.error('Không tìm thấy khuyến mãi:', err)
    promotion.value = null
  } finally {
    loading.value = false
  }
}

watch(
  () => route.params.id,
  (id) => {
    fetchPromotion(id)
  },
  { immediate: true }
)

const handleSubmit = async (formData) => {
  try {
    submitting.value = true

    await promotionService.update(route.params.id, formData)

    alert('Cập nhật thành công')
    router.push('/admin/promotions')

  } catch (err) {
    console.error(err)
    alert('Cập nhật thất bại')
  } finally {
    submitting.value = false
  }
}

const goBack = () => {
  router.push('/admin/promotions')
}
</script>

