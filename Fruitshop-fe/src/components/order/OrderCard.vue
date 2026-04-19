<template>
  <div
    class="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
  >
    <!-- Left -->
    <div class="flex items-start gap-4">
      <div class="w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 font-semibold">
        #{{ order._id.slice(-4).toUpperCase() }}
      </div>
      <div>
        <p class="text-sm text-gray-500">Ngày đặt</p>
        <p class="font-medium text-gray-800">{{ formatDate(order.createdAt) }}</p>
        <p class="text-sm text-gray-500 mt-1">{{ order.items.length }} sản phẩm</p>
      </div>
    </div>

    <!-- Middle -->
    <div class="flex items-center gap-4">
      <span
        class="px-3 py-1 rounded-full text-xs font-semibold"
        :class="statusBadgeClass(order.status)"
      >
        {{ statusLabel(order.status) }}
      </span>
      <p class="text-lg font-semibold text-gray-900">
        {{ formatPrice(order.totalPrice) }}
      </p>
    </div>

    <!-- Right -->
    <RouterLink
      :to="{ name: 'OrderDetail', params: { id: order._id } }"
      class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition text-sm font-medium"
    >
      Xem chi tiết
      <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </RouterLink>
  </div>
</template>

<script setup>
defineProps({
  order: {
    type: Object,
    required: true
  }
})

function formatDate(date) {
  return new Date(date).toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

function formatPrice(price) {
  return price?.toLocaleString('vi-VN') + '₫'
}

function statusBadgeClass(status) {
  switch (status) {
    case 'pending': return 'bg-yellow-100 text-yellow-700'
    case 'processing': return 'bg-blue-100 text-blue-700'
    case 'shipping': return 'bg-indigo-100 text-indigo-700'
    case 'delivered':
    case 'completed': return 'bg-emerald-100 text-emerald-700'
    case 'cancelled': return 'bg-red-100 text-red-700'
    default: return 'bg-gray-100 text-gray-700'
  }
}

function statusLabel(status) {
  switch (status) {
    case 'pending': return 'Chờ xử lý'
    case 'processing': return 'Đang xử lý'
    case 'shipping': return 'Đang giao'
    case 'delivered':
    case 'completed': return 'Hoàn thành'
    case 'cancelled': return 'Đã huỷ'
    default: return 'Không xác định'
  }
}
</script>
