<template>
  <MainLayout>
    <div class="pt-24">
      <div class="max-w-7xl mx-auto px-4 py-10">

        <h1 class="text-2xl font-bold text-gray-800 mb-6">
          Lịch sử đơn hàng
        </h1>

        <!-- Loading -->
        <div v-if="loading" class="text-center text-gray-500 py-10">
          Đang tải đơn hàng...
        </div>

        <!-- Empty -->
        <OrderEmptyState
          v-else-if="orders.length === 0"
        />

        <!-- Order list -->
        <div v-else>

          <div class="space-y-4">
            <OrderCard
              v-for="order in paginatedOrders"
              :key="order._id"
              :order="order"
            />
          </div>

          <!-- Pagination -->
          <Pagination
            v-if="totalPages > 1"
            :currentPage="currentPage"
            :totalPages="totalPages"
            @update:page="changePage"
          />

        </div>

        <!-- Error -->
        <p
          v-if="error"
          class="text-red-500 text-center mt-4"
        >
          {{ error }}
        </p>

      </div>
    </div>
  </MainLayout>
</template>

<script setup>

import { ref, onMounted, computed } from "vue"
import MainLayout from "@/layouts/MainLayout.vue"
import orderService from "@/services/order.service"

import OrderCard from "@/components/order/OrderCard.vue"
import OrderEmptyState from "@/components/order/OrderEmptyState.vue"
import Pagination from "@/components/pagination/FancyPagination.vue"

const orders = ref([])
const loading = ref(true)
const error = ref("")

const currentPage = ref(1)
const perPage = 5

const totalPages = computed(() =>
  Math.ceil(orders.value.length / perPage)
)

const paginatedOrders = computed(() => {

  const start = (currentPage.value - 1) * perPage
  const end = start + perPage

  return orders.value.slice(start, end)

})

function changePage(page){
  currentPage.value = page
}

async function loadOrders() {
  try {
    const data = await orderService.getMyOrders()

    orders.value = (Array.isArray(data) ? data : []).map(order => ({
      ...order,
      status: normalizeStatus(order.status),
      items: normalizeItems(order.items)
    }))

  } catch (err) {
    console.error("Load orders error:", err)
    error.value = "Không thể tải lịch sử đơn hàng."
  } finally {
    loading.value = false
  }
}

function normalizeItems(items = []) {
  return items.map(item => ({
    _id: item._id,

    name:
      item.boxName ||
      item.name ||
      "Sản phẩm",

    price: Number(item.price || 0),
    quantity: Number(item.quantity || 1),

    image: item.image || "",

    isGiftBox: !!item.boxId,
    boxName: item.boxName || null
  }))
}

// 🔥 mapping chuẩn
function normalizeStatus(status) {
  switch (status) {
    case 'completed':
    case 'success':
      return 'delivered'

    case 'in_transit':
      return 'shipping'

    case 'in_progress':
      return 'processing'

    default:
      return status || 'pending'
  }
}

onMounted(() => {

  console.log("ORDER PAGE MOUNT")

  loadOrders()

})

</script>