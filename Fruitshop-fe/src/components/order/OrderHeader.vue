<template>
  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <div>
      <h1 class="text-2xl font-semibold text-gray-900">Chi tiết đơn hàng</h1>
      <p class="text-sm text-gray-500">Mã đơn: #{{ order._id }}</p>
    </div>
    <span
      class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold"
      :class="statusBadgeClass(order.status)"
    >
      {{ statusLabel(order.status) }}
    </span>
  </div>
</template>

<script setup>
defineProps({
  order: {
    type: Object,
    required: true
  }
})

function statusBadgeClass(status) {
  switch (status) {
    case 'pending': return 'bg-yellow-100 text-yellow-700'
    case 'processing': return 'bg-blue-100 text-blue-700'
    case 'shipping': return 'bg-indigo-100 text-indigo-700'
    case 'delivered': return 'bg-emerald-100 text-emerald-700'
    case 'cancelled': return 'bg-red-100 text-red-700'
    default: return 'bg-gray-100 text-gray-700'
  }
}

function statusLabel(status) {
  switch (status) {
    case 'pending': return 'Chờ xử lý'
    case 'processing': return 'Đang xử lý'
    case 'shipping': return 'Đang giao'
    case 'delivered': return 'Đã giao'
    case 'cancelled': return 'Đã huỷ'
    default: return 'Không xác định'
  }
}
</script>
