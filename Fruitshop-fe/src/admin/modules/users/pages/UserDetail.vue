<template>
  <AdminLayout>
    <div class="space-y-8">
      <!-- Breadcrumb + Back -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <AdminBreadcrumb :items="breadcrumb" />

        <button
          class="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition"
          @click="goBack"
        >
          ← Quay về danh sách
        </button>
      </div>

      <!-- Header Status -->
      <div class="bg-white rounded-2xl shadow p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h2 class="text-xl font-semibold text-slate-900">
            Hồ sơ khách hàng
          </h2>
          <p class="text-sm text-slate-500 mt-1">
            Thông tin tài khoản, lịch sử mua hàng và quản lý trạng thái.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <span
            class="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold"
            :class="user.isActive
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-rose-100 text-rose-700'"
          >
            {{ user.isActive ? 'Hoạt động' : 'Bị khóa' }}
          </span>

          <button
            class="px-4 py-2 rounded-xl text-sm font-medium transition"
            :class="user.isActive
              ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
              : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'"
            @click="confirmToggle = true"
          >
            {{ user.isActive ? 'Khóa tài khoản' : 'Kích hoạt tài khoản' }}
          </button>
        </div>
      </div>

      <!-- Profile Card -->
      <UserProfileCard :user="user" />

      <!-- Admin Actions -->
      <div class="bg-white rounded-2xl shadow p-6 space-y-4">
        <h3 class="text-lg font-semibold text-slate-900">Thao tác quản trị</h3>

        <div class="flex flex-wrap gap-3">
          <button
            class="px-4 py-2 rounded-xl text-sm font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
            @click="handleEditRole"
          >
            Thay đổi vai trò
          </button>

          <button
            class="px-4 py-2 rounded-xl text-sm font-medium bg-amber-100 text-amber-700 hover:bg-amber-200 transition"
            @click="handleResetPassword"
          >
            Đặt lại mật khẩu
          </button>
        </div>
      </div>
    </div>

    <!-- Confirm Modal -->
    <ConfirmModal
      v-model="confirmToggle"
      title="Xác nhận thay đổi trạng thái"
      :message="user.isActive
        ? 'Bạn có chắc chắn muốn khóa tài khoản này không?'
        : 'Bạn có chắc chắn muốn kích hoạt tài khoản này không?'"
      @confirm="toggleStatus"
    />
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import AdminBreadcrumb from '@/admin/modules/users/components/AdminBreadcrumb.vue'
import ConfirmModal from '@/admin/modules/users/components/ConfirmModal.vue'
import UserProfileCard from '@/admin/modules/users/components/UserProfileCard.vue'
import userService from '../services/user.service'

const route = useRoute()
const router = useRouter()
const user = ref({})
const confirmToggle = ref(false)

const breadcrumb = computed(() => [
  { label: 'Người dùng', to: '/admin/users' },
  { label: user.value?.name || 'Chi tiết' }
])

const fetchUser = async () => {
  try {
    user.value = await userService.getById(route.params.id)
  } catch (error) {
    console.error('Lỗi tải chi tiết người dùng:', error)
  }
}

const toggleStatus = async () => {
  await userService.toggleStatus(user.value._id)
  await fetchUser()
  confirmToggle.value = false
}

const goBack = () => {
  router.push('/admin/users')
}

const handleEditRole = () => {
  alert('Tính năng thay đổi vai trò sẽ được triển khai sau.')
}

const handleResetPassword = () => {
  alert('Tính năng đặt lại mật khẩu sẽ được triển khai sau.')
}

onMounted(fetchUser)
</script>
