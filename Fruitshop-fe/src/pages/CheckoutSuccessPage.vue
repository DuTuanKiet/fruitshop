<template>
  <MainLayout>
    <div class="min-h-screen relative flex items-center justify-center px-4 py-16">
      
      <div class="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-emerald-100"></div>
      <div class="absolute inset-0 backdrop-blur-sm"></div>

      <div
        class="relative max-w-2xl w-full bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-10 space-y-8 text-center border border-white/40"
      >
        <OrderStatusIcon status="success" />

        <div>
          <h1 class="text-3xl font-semibold text-gray-900">
            Thanh toán thành công
          </h1>

          <p class="text-gray-600 mt-2">
            Đơn hàng của bạn đã được ghi nhận.
          </p>
        </div>

        <OrderInfoCard v-if="order" :order="order" />

        <div v-if="order" class="text-sm text-gray-600">
          📧 Email xác nhận đã được gửi đến:
          <strong>{{ order.customerInfo?.email }}</strong>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center pt-6">
          <RouterLink
            :to="`/orders/${order?._id}`"
            class="px-6 py-3 rounded-xl bg-green-600 text-white font-medium shadow hover:bg-green-700 transition"
          >
            Xem chi tiết đơn hàng
          </RouterLink>

          <RouterLink
            to="/products"
            class="px-6 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
          >
            Tiếp tục mua sắm
          </RouterLink>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRoute, useRouter } from "vue-router"

import MainLayout from "@/layouts/MainLayout.vue"
import orderService from "@/services/order.service"

import OrderStatusIcon from "@/components/orderTracking/OrderStatusIcon.vue"
import OrderInfoCard from "@/components/orderTracking/OrderInfoCard.vue"

const route = useRoute()
const router = useRouter()

const order = ref(null)

onMounted(async () => {
  const id = route.query.id

  if (!id) {
    console.warn("Không có orderId trong query")
    router.replace("/")
    return
  }

  try {
    const res = await orderService.getOrderById(id)

    order.value =
      res?.data?.data ||
      res?.data ||
      res

  } catch (err) {
    console.error("Load order error:", err)
  }
})
const statusText = (status) => {
  const map = {
    pending: "Chờ xác nhận",
    confirmed: "Đã xác nhận",
    processing: "Đang chuẩn bị",
    shipping: "Đang giao hàng",
    delivered: "Đã giao hàng",
    cancelled: "Đã huỷ",
    success: "Thành công"
  }

  return map[status] || status
}
</script>