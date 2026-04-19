<template>
  <AdminLayout>
    <div class="max-w-6xl mx-auto py-8 space-y-8">

      <!-- HEADER -->
      <div class="flex justify-between items-center">
        <div>
          <h1 class="text-2xl font-bold text-gray-800">
            Cài đặt cửa hàng
          </h1>
          <p class="text-gray-500 text-sm">
            Quản lý thông tin hiển thị, vận chuyển và bảo trì hệ thống
          </p>
        </div>

        <button
          @click="save"
          :disabled="loading"
          class="px-6 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition disabled:opacity-50"
        >
          {{ loading ? 'Đang lưu...' : 'Lưu thay đổi' }}
        </button>
      </div>

      <!-- FORM SECTIONS -->
      <StoreInfoForm v-model="form" />
      <ShippingSettingsForm v-model="form" />
      <MaintenanceSettingsForm v-model="form" />

    </div>
  </AdminLayout>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'

import settingsService from '../services/settings.service'
import StoreInfoForm from '../components/StoreInfoForm.vue'
import ShippingSettingsForm from '../components/ShippingSettingsForm.vue'
import MaintenanceSettingsForm from '../components/MaintenanceSettingsForm.vue'

const router = useRouter()
const loading = ref(false)

const form = reactive({
  storeName: '',
  logo: '',
  contactEmail: '',
  hotline: '',
  address: '',
  shippingFee: 0,
  freeShippingThreshold: 0,
  maintenanceMode: false,
  maintenanceMessage: ''
})

const loadData = async () => {
  const data = await settingsService.get()
  Object.assign(form, data)
}

const save = async () => {
  try {
    loading.value = true
    await settingsService.update(form)
    alert('Cập nhật thành công')
  } catch (err) {
    alert('Có lỗi xảy ra')
  } finally {
    loading.value = false
  }
}

onMounted(loadData)
</script>