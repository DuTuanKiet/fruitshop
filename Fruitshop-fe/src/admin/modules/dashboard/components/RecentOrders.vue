<template>
  <div class="bg-white rounded-2xl shadow p-6">
    <h3 class="text-lg font-semibold text-gray-800 mb-4">Đơn hàng gần đây</h3>

    <table class="w-full text-sm">
      <thead>
        <tr class="text-gray-500 ">
          <th class="py-2 text-left">Mã</th>
          <th class="py-2 text-left">Khách hàng</th>
          <th class="py-2 text-left">Tổng tiền</th>
          <th class="py-2 text-left">Trạng thái</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in orders" :key="order._id" class="border-b last:border-b-0">
          <td class="py-2 font-medium">#{{ order._id.slice(-6).toUpperCase() }}</td>
          <td class="py-2">{{ order.user?.name || 'N/A' }}</td>
          <td class="py-2">{{ formatPrice(order.totalPrice) }}</td>
          <td class="py-2">
            <span class="px-3 py-1 rounded-full text-xs font-semibold"
              :class="statusClass(order.status)">
              {{ order.status }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
const props = defineProps({ orders: Array })

function formatPrice(v) {
  return v?.toLocaleString('vi-VN') + '₫'
}

function statusClass(status) {
  switch (status) {
    case 'pending': return 'bg-yellow-100 text-yellow-700'
    case 'processing': return 'bg-blue-100 text-blue-700'
    case 'shipping': return 'bg-indigo-100 text-indigo-700'
    case 'delivered': return 'bg-emerald-100 text-emerald-700'
    case 'cancelled': return 'bg-red-100 text-red-700'
    default: return 'bg-gray-100 text-gray-700'
  }
}
</script>