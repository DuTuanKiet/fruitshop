<template>
  <div class="bg-white rounded-2xl shadow p-6 space-y-6">

    <!-- TITLE -->
    <h2 class="text-xl font-bold text-gray-800">
      Chi tiết đơn hàng
    </h2>

    <!-- INFO GRID -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

      <!-- CUSTOMER -->
      <div>
        <p class="text-sm text-gray-500">Khách hàng</p>
        <p class="font-medium">
          {{ customer.fullName }}
        </p>
      </div>

      <!-- PHONE -->
      <div>
        <p class="text-sm text-gray-500">Điện thoại</p>
        <p class="font-medium">
          {{ customer.phone }}
        </p>
      </div>

      <!-- EMAIL -->
      <div>
        <p class="text-sm text-gray-500">Email</p>
        <p class="font-medium">
          {{ customer.email }}
        </p>
      </div>

      <!-- ADDRESS -->
      <div>
        <p class="text-sm text-gray-500">Địa chỉ giao hàng</p>
        <p class="font-medium">
          {{ address }}
        </p>
      </div>

      <!-- TOTAL -->
      <div>
        <p class="text-sm text-gray-500">Tổng tiền</p>
        <p class="font-semibold text-emerald-600">
          {{ formatPrice(order.totalPrice) }}
        </p>
      </div>

      <!-- STATUS -->
      <div>
        <p class="text-sm text-gray-500">Trạng thái</p>

        <select
          v-model="status"
          @change="handleChange"
          class="mt-1 w-full rounded-lg border-gray-300 focus:ring-emerald-500"
        >
          <option value="pending">Chờ xử lý</option>
          <option value="processing">Đang xử lý</option>
          <option value="shipping">Đang giao</option>
          <option value="completed">Hoàn thành</option>
          <option value="cancelled">Hủy</option>
        </select>

      </div>

    </div>

  </div>
</template>

<script setup>

import { ref, watch, computed } from "vue"

/* ================= PROPS ================= */

const props = defineProps({
  order: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(["updateStatus"])

/* ================= STATE ================= */

const status = ref(props.order.status)

/* ================= CUSTOMER INFO ================= */

const customer = computed(() => ({
  fullName: props.order.customerInfo?.fullName || "N/A",
  phone: props.order.customerInfo?.phone || "N/A",
  email: props.order.customerInfo?.email || "N/A"
}))

/* ================= ADDRESS ================= */

const address = computed(() => {

  const info = props.order.customerInfo

  if (!info) return "N/A"

  return [
    info.addressDetail,
    info.ward,
    info.district,
    info.province
  ]
    .filter(Boolean)
    .join(", ")

})

/* ================= WATCH ================= */

watch(
  () => props.order.status,
  (v) => {
    status.value = v
  }
)

/* ================= UPDATE STATUS ================= */

function handleChange() {
  emit("updateStatus", status.value)
}

/* ================= FORMAT PRICE ================= */

function formatPrice(value) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(value || 0)
}

</script>