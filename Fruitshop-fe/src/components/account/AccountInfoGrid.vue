<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
    <InfoItem label="Họ và tên" :value="user.name || '—'" />
    <InfoItem label="Email" :value="user.email || '—'" />
    <InfoItem label="Số điện thoại" :value="user.phone || 'Chưa cập nhật'" />
    <InfoItem label="Vai trò" :value="formatRole(user.role)" />
    <InfoItem label="Trạng thái" :value="user.isActive ? 'Đang hoạt động' : 'Bị khóa'" />
    <InfoItem label="Ngày tạo tài khoản" :value="formatDate(user.createdAt)" />
    <InfoItem label="Phương thức đăng nhập" :value="formatProvider(user.provider)" />
  </div>
</template>

<script setup>
import InfoItem from './InfoItem.vue'

defineProps({
  user: { type: Object, required: true }
})

const formatDate = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

const formatProvider = (provider) => {
  if (!provider) return '—'
  return provider === 'google' ? 'Google' : 'Email & mật khẩu'
}

const formatRole = (role) => {
  return role === 'admin' ? 'Quản trị viên' : 'Người dùng'
}
</script>
