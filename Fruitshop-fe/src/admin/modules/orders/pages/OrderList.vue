<template>
  <AdminLayout>
    <div class="space-y-8">

      <!-- HEADER -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 class="text-2xl font-semibold text-gray-900">
            Quản lý đơn hàng
          </h2>
          <p class="text-sm text-gray-500">
            Theo dõi, cập nhật và quản lý trạng thái đơn hàng
          </p>
        </div>

        <div class="flex flex-col md:flex-row md:items-center gap-3">

  <!-- Search -->
  <input
    v-model="filters.keyword"
    @input="handleSearch"
    type="text"
    placeholder="Tìm theo mã đơn..."
    class="w-full md:w-80 h-10 px-4 border border-gray-300 rounded-lg
           focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
  />

  <!-- Status -->
  <select
    v-model="filters.status"
    @change="handleSearch"
    class="w-full md:w-56 h-10 px-4 border border-gray-300 rounded-lg bg-white
           focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
  >
    <option value="">Tất cả trạng thái</option>
    <option value="pending">Chờ xử lý</option>
    <option value="paid">Đã thanh toán</option>
    <option value="shipped">Đang giao</option>
    <option value="completed">Hoàn thành</option>
    <option value="cancelled">Đã hủy</option>
  </select>

</div>
      </div>

      <!-- CARD WRAPPER -->
      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <OrderTable
          :orders="orders"
          :loading="loading"
          @view="viewOrder"
        />
      </div>

      <!-- PAGINATION -->
      <div class="flex justify-center mt-6">
        <FancyPagination
          :current-page="page"
          :total-pages="totalPages"
          @update:page="handlePageChange"
        />
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import OrderTable from '../components/OrderTable.vue'
import FancyPagination from '@/components/pagination/FancyPagination.vue'
import orderService from '../services/order.service'

const router = useRouter()

const orders = ref([])
const loading = ref(false)
const page = ref(1)
const totalPages = ref(1)

const filters = ref({
  keyword: '',
  status: ''
})

/* ===================== LOAD DATA ===================== */

const loadOrders = async () => {
  loading.value = true
  try {
    const res = await orderService.getAll({
      page: page.value,
      limit: 10,
      ...filters.value
    })

    // Nếu BE chưa có pagination
    orders.value = res.orders || res
    totalPages.value = res.totalPages || 1

  } catch (err) {
    console.error('Lỗi tải đơn hàng:', err)
  } finally {
    loading.value = false
  }
}

onMounted(loadOrders)
watch(page, loadOrders)

/* ===================== ACTIONS ===================== */

const handleSearch = () => {
  page.value = 1
  loadOrders()
}

const handlePageChange = (newPage) => {
  page.value = newPage
}

const viewOrder = (id) => {
  router.push(`/admin/orders/${id}`)
}
</script>
