<template>
  <MainLayout>
    <div class="min-h-screen bg-gray-50 pt-24 pb-16">
      <div class="max-w-7xl mx-auto px-6 space-y-10">

        <!-- LOADING -->
        <div v-if="loading" class="text-center py-20 text-gray-500">
          Đang tải đơn hàng...
        </div>

        <!-- NOT FOUND -->
        <div v-else-if="!order" class="text-center py-20 text-red-500">
          Không tìm thấy đơn hàng
        </div>

        <!-- CONTENT -->
        <div v-else class="space-y-10">

          <!-- HEADER -->
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 class="text-2xl font-bold text-gray-900">
                Chi tiết đơn hàng
              </h1>

              <p class="text-sm text-gray-500">
                Mã đơn hàng:
                <strong>#{{ order._id }}</strong>
              </p>
            </div>

            <span
              class="px-4 py-2 rounded-xl text-sm font-semibold w-fit"
              :class="statusClass"
            >
              {{ statusLabel }}
            </span>
          </div>

          <!-- TIMELINE -->
          <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h3 class="font-semibold mb-8">
              Trạng thái đơn hàng
            </h3>

            <div class="relative flex justify-between items-center">
              <div class="absolute top-5 left-0 right-0 h-[2px] bg-gray-200"></div>

              <div
                v-for="step in steps"
                :key="step.key"
                class="relative flex flex-col items-center flex-1"
              >
                <div
                  class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold z-10"
                  :class="step.active
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-500'"
                >
                  ✓
                </div>

                <p class="text-xs mt-3 text-center">
                  {{ step.label }}
                </p>
              </div>
            </div>
          </div>

          <!-- GRID -->
          <div class="grid lg:grid-cols-3 gap-10">

            <!-- LEFT -->
            <div class="lg:col-span-2 space-y-10">

              <!-- CUSTOMER -->
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 class="font-semibold mb-4">
                  Thông tin khách hàng
                </h3>

                <div class="grid md:grid-cols-2 gap-6 text-sm">
                  <div class="space-y-2">
                    <p><strong>Họ tên:</strong> {{ order.customerInfo?.fullName }}</p>
                    <p><strong>Điện thoại:</strong> {{ order.customerInfo?.phone }}</p>
                    <p><strong>Email:</strong> {{ order.customerInfo?.email }}</p>
                  </div>

                  <div class="space-y-2">
                    <p>
                      <strong>Địa chỉ:</strong><br>
                      {{ order.customerInfo?.addressDetail }},
                      {{ order.customerInfo?.ward }},
                      {{ order.customerInfo?.district }},
                      {{ order.customerInfo?.province }}
                    </p>

                    <p>
                      <strong>Ghi chú:</strong>
                      {{ order.customerInfo?.note || "Không có" }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- PRODUCTS -->
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 class="font-semibold mb-6">
                  Sản phẩm
                </h3>

                <div class="space-y-4">
                  <div
                    v-for="item in order.items"
                    :key="item._id"
                    class="flex items-center justify-between border-b pb-4 last:border-none"
                  >
                    <div class="flex items-center gap-4">

                      <img
                        :src="getImage(item.image)"
                        class="w-16 h-16 object-cover rounded-lg"
                      >

                      <div>
                        <p class="font-medium text-gray-900">
                          {{ item.isGiftBox ? "🎁 " + (item.boxName || "Giỏ quà") : item.name }}
                        </p>

                        <p class="text-sm text-gray-500">
                          Số lượng: {{ item.quantity }}
                        </p>
                      </div>
                    </div>

                    <p class="font-semibold text-gray-900">
                      {{ formatPrice(item.price * item.quantity) }}
                    </p>
                  </div>
                </div>
              </div>

            </div>

            <!-- RIGHT -->
            <div class="space-y-10">

              <!-- PAYMENT SUMMARY -->
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 class="font-semibold mb-4">
                  Thanh toán
                </h3>

                <div class="space-y-3 text-sm">
                  <div class="flex justify-between">
                    <span>Tạm tính</span>
                    <span>{{ formatPrice(subtotal) }}</span>
                  </div>

                  <div class="flex justify-between">
                    <span>Phí vận chuyển</span>
                    <span>{{ formatPrice(order.shippingFee || 0) }}</span>
                  </div>

                  <div class="flex justify-between text-red-500">
                    <span>Giảm giá</span>
                    <span>- {{ formatPrice(order.discount || 0) }}</span>
                  </div>

                  <div class="border-t pt-3 flex justify-between font-semibold text-lg">
                    <span>Tổng cộng</span>
                    <span class="text-green-600">
                      {{ formatPrice(total) }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- PAYMENT -->
              <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 class="font-semibold mb-4">
                  Phương thức thanh toán
                </h3>

                <p class="text-sm">
                  {{ paymentLabel }}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import { useRoute } from "vue-router"
import MainLayout from "@/layouts/MainLayout.vue"
import orderService from "@/services/order.service"

const route = useRoute()

const order = ref(null)
const loading = ref(true)

/* ================= IMAGE ================= */

const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_URL || "http://localhost:5000"

function getImage(img) {
  if (!img) return "/no-image.png"
  if (typeof img !== "string") return "/no-image.png"
  if (img.startsWith("http")) return img

  const clean = img.replace(/\\/g, "/")

  return clean.startsWith("/")
    ? IMAGE_BASE_URL + clean
    : IMAGE_BASE_URL + "/" + clean
}

/* ================= LOAD ORDER (FIX CỨNG) ================= */

async function loadOrder() {
  try {
    const id = route.params.id || route.query.id
    if (!id) return

    const res = await orderService.getOrderById(id)

    const raw =
      res?.data?.data ||
      res?.data ||
      res

    if (!raw) throw new Error("Order empty")

    const items = (raw.items || []).map(item => {
      const product = item.productId || item.product || {}

      return {
        _id: product._id || item._id,

        name:
          item.boxName ||
          product.name ||
          item.name ||
          "Sản phẩm",

        price:
          Number(product.price || item.price || 0),

        quantity:
          Number(item.quantity || 1),

        image:
          product.image ||
          product.images?.[0] ||
          item.image ||
          "",

        isGiftBox: !!item.boxId,
        boxName: item.boxName || null
      }
    })

    order.value = {
      ...raw,
      items
    }

  } catch (err) {
    console.error("Load order error:", err)
    order.value = null
  } finally {
    loading.value = false
  }
}

onMounted(loadOrder)

/* ================= PRICE ================= */

const subtotal = computed(() =>
  order.value?.items?.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  ) || 0
)

const total = computed(() =>
  subtotal.value +
  (order.value?.shippingFee || 0) -
  (order.value?.discount || 0)
)

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(price)
}

/* ================= STATUS ================= */

const statusMap = {
  pending: "Chờ xác nhận",
  processing: "Đang chuẩn bị",
  shipping: "Đang giao hàng",
  completed: "Hoàn tất",
  cancelled: "Đã huỷ"
}

const statusLabel = computed(() =>
  statusMap[order.value?.status] || order.value?.status
)

const statusClass = computed(() => {
  const map = {
    pending: "bg-yellow-100 text-yellow-700",
    processing: "bg-blue-100 text-blue-700",
    shipping: "bg-purple-100 text-purple-700",
    completed: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700"
  }
  return map[order.value?.status] || "bg-gray-100 text-gray-600"
})

/* ================= PAYMENT ================= */

const paymentMap = {
  cod: "Thanh toán khi nhận hàng (COD)",
  momo: "Ví MoMo",
  bank: "Chuyển khoản ngân hàng"
}

const paymentLabel = computed(() =>
  paymentMap[order.value?.paymentMethod] ||
  order.value?.paymentMethod
)

/* ================= TIMELINE ================= */

const steps = computed(() => {
  if (!order.value) return []

  const flow = ["pending", "processing", "shipping", "completed"]
  const index = flow.indexOf(order.value.status)

  return flow.map((step, i) => ({
    key: step,
    label: {
      pending: "Đã đặt hàng",
      processing: "Đang chuẩn bị",
      shipping: "Đang giao",
      completed: "Hoàn tất"
    }[step],
    active: index >= i
  }))
})
</script>