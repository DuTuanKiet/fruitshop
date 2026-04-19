<template>
  <div class="overflow-x-auto">

    <table class="min-w-full text-sm">

      <!-- HEADER -->
      <thead class="border-b bg-gray-50">
        <tr class="text-gray-600">
          <th class="py-3 px-4 text-left">Mã</th>
          <th class="py-3 px-4 text-left">Khách hàng</th>
          <th class="py-3 px-4 text-left">Tổng tiền</th>
          <th class="py-3 px-4 text-left">Trạng thái</th>
          <th class="py-3 px-4 text-right">Hành động</th>
        </tr>
      </thead>

      <!-- BODY -->
      <tbody>

        <!-- LOADING -->
        <tr v-if="loading">
          <td colspan="5" class="py-6 text-center text-gray-500">
            Đang tải dữ liệu...
          </td>
        </tr>

        <!-- ORDERS -->
        <tr
          v-for="order in orders"
          :key="order._id"
          class="border-b last:border-b-0 hover:bg-gray-50 transition"
        >

          <!-- ORDER ID -->
          <td class="py-3 px-4 font-medium">
            #{{ order._id.slice(-6).toUpperCase() }}
          </td>

          <!-- CUSTOMER -->
          <td class="py-3 px-4">
            {{ order.userId?.name || 'N/A' }}
          </td>

          <!-- TOTAL -->
          <td class="py-3 px-4">
            {{ formatPrice(order.totalPrice) }}
          </td>

          <!-- STATUS -->
          <td class="py-3 px-4">

            <span
              class="px-2 py-1 rounded-full text-xs font-medium"
              :class="statusClass(order.status)"
            >
              {{ statusLabel(order.status) }}
            </span>

          </td>

          <!-- ACTION -->
          <td class="py-3 px-4 text-right">

            <button
              class="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200"
              @click="$emit('view', order._id)"
            >
              Xem
            </button>

          </td>

        </tr>

        <!-- EMPTY -->
        <tr v-if="!loading && orders.length === 0">
          <td colspan="5" class="py-6 text-center text-gray-500">
            Không có đơn hàng nào
          </td>
        </tr>

      </tbody>

    </table>

  </div>
</template>

<script setup>

/* ================= PROPS ================= */

defineProps({
  orders: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})

defineEmits(["view"])

/* ================= FORMAT PRICE ================= */

function formatPrice(value) {

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(value || 0)

}

/* ================= STATUS MAP ================= */

const STATUS_LABEL = {
  pending: "Chờ xử lý",
  processing: "Đang xử lý",
  shipping: "Đang giao",
  completed: "Hoàn thành",
  cancelled: "Đã hủy"
}

const STATUS_CLASS = {
  pending: "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipping: "bg-indigo-100 text-indigo-700",
  completed: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700"
}

/* ================= STATUS FUNCTIONS ================= */

function statusLabel(status) {
  return STATUS_LABEL[status] || "-"
}

function statusClass(status) {
  return STATUS_CLASS[status] || "bg-gray-100 text-gray-700"
}

</script>