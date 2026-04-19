<template>
  <div class="bg-white/90 backdrop-blur-xl rounded-2xl shadow-lg p-6 space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div class="flex items-center gap-4">
        <img
          :src="user.avatar || defaultAvatar"
          class="w-16 h-16 rounded-full object-cover border"
          alt="Avatar"
        />
        <div>
          <h3 class="text-lg font-semibold text-slate-900">
            {{ user.name || 'Chưa cập nhật' }}
          </h3>
          <p class="text-sm text-slate-500">
            {{ user.email }}
          </p>
          <p class="text-xs text-slate-400 mt-1">
            Hạng thành viên: 
            <span class="font-semibold text-emerald-600">
              {{ user.membership || 'Standard' }}
            </span>
          </p>
        </div>
      </div>

      <span
        class="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold"
        :class="user.isActive
          ? 'bg-emerald-100 text-emerald-700'
          : 'bg-rose-100 text-rose-700'"
      >
        {{ user.isActive ? 'Hoạt động' : 'Bị khóa' }}
      </span>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard label="Tổng đơn hàng" :value="user.totalOrders || 0" />
      <StatCard label="Tổng chi tiêu" :value="formatCurrency(user.totalSpent || 0)" />
      <StatCard label="Hạng thành viên" :value="user.membership || 'Standard'" />
    </div>

    <!-- Info Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <InfoItem label="Họ tên" :value="user.name || '—'" />
      <InfoItem label="Email" :value="user.email || '—'" />
      <InfoItem label="Số điện thoại" :value="user.phone || '—'" />
      <InfoItem label="Vai trò" :value="user.role || '—'" />
      <InfoItem label="Phương thức đăng nhập" :value="user.provider || '—'" />
      <InfoItem label="Trạng thái tài khoản" :value="user.isActive ? 'Hoạt động' : 'Bị khóa'" />
      <InfoItem label="Ngày tạo" :value="formatDate(user.createdAt)" />
      <InfoItem label="Cập nhật gần nhất" :value="formatDate(user.updatedAt)" />
      <InfoItem label="ID người dùng" :value="user._id" mono />
    </div>

    <!-- Shipping Address -->
    <div class="space-y-2">
      <h4 class="text-sm font-semibold text-slate-700">Địa chỉ giao hàng</h4>
      <p class="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
        {{ user.shippingAddress || 'Chưa có địa chỉ giao hàng' }}
      </p>
    </div>

    <!-- Order History -->
    <div class="space-y-3">
      <h4 class="text-sm font-semibold text-slate-700">Lịch sử mua hàng</h4>

      <div v-if="!user.orders || user.orders.length === 0" class="text-sm text-slate-500">
        Người dùng chưa có đơn hàng.
      </div>

      <div
        v-for="order in user.orders"
        :key="order._id"
        class="border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
      >
        <div>
          <p class="text-sm font-semibold text-slate-800">
            Mã đơn: {{ order.code }}
          </p>
          <p class="text-xs text-slate-500">
            {{ formatDate(order.createdAt) }}
          </p>
        </div>

        <div class="text-sm text-slate-600">
          {{ order.items.length }} sản phẩm • 
          <span class="font-semibold text-slate-800">
            {{ formatCurrency(order.totalAmount) }}
          </span>
        </div>

        <span
          class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
          :class="statusClass(order.status)"
        >
          {{ order.status }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  user: {
    type: Object,
    required: true
  }
})

const defaultAvatar =
  'https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=User'

const formatDate = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleString('vi-VN')
}

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount)
}

const statusClass = (status) => {
  switch (status) {
    case 'Đã giao':
      return 'bg-emerald-100 text-emerald-700'
    case 'Đang giao':
      return 'bg-blue-100 text-blue-700'
    case 'Đã hủy':
      return 'bg-rose-100 text-rose-700'
    default:
      return 'bg-slate-100 text-slate-700'
  }
}
</script>

<script>
export default {
  components: {
    InfoItem: {
      props: { label: String, value: String, mono: Boolean },
      template: `
        <div>
          <p class="text-xs text-slate-400 uppercase tracking-wide">{{ label }}</p>
          <p
            class="mt-1 font-medium text-slate-800"
            :class="mono ? 'font-mono text-xs break-all' : ''"
          >
            {{ value }}
          </p>
        </div>
      `
    },
    StatCard: {
      props: { label: String, value: [String, Number] },
      template: `
        <div class="bg-slate-50 rounded-xl p-4">
          <p class="text-xs text-slate-500 uppercase tracking-wide">{{ label }}</p>
          <p class="mt-1 text-lg font-semibold text-slate-900">
            {{ value }}
          </p>
        </div>
      `
    }
  }
}
</script>
