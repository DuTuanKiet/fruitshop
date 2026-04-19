<template>
  <div class="bg-white rounded-xl shadow-sm border p-5 space-y-4">
    <h2 class="text-lg font-semibold text-gray-800 mb-4">Tổng kết đơn hàng</h2>

    <div class="space-y-3 text-sm">
      <div class="flex justify-between">
        <span class="text-gray-600">Tạm tính</span>
        <span class="font-medium">{{ formatPrice(order.totalPrice) }}</span>
      </div>

      <div class="flex justify-between">
        <span class="text-gray-600">Phí vận chuyển</span>
        <span class="font-medium">0₫</span>
      </div>

      <div class="border-t pt-3 flex justify-between text-base font-semibold">
        <span>Tổng cộng</span>
        <span>{{ formatPrice(order.totalPrice) }}</span>
      </div>
    </div>

    <div class="pt-4 border-t space-y-2 text-sm text-gray-600">
      <p>
        <span class="font-medium text-gray-800">Ngày đặt:</span>
        {{ formatDate(order.createdAt) }}
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  order: {
    type: Object,
    required: true
  }
})

function formatPrice(price) {
  return price?.toLocaleString('vi-VN') + '₫'
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('vi-VN')
}
</script>
