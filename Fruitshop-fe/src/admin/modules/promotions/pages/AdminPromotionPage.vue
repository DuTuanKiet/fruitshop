<template>
  <AdminLayout>
    <div class="p-6 space-y-6">

      <!-- HEADER (GIỐNG CATEGORY) -->
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-semibold text-gray-900">
            Quản lý khuyến mãi
          </h2>
          <p class="text-sm text-gray-500">
            Tạo, chỉnh sửa và tìm kiếm chương trình khuyến mãi
          </p>
        </div>

        <button
          @click="createPromotion"
          class="px-5 py-2 rounded-xl bg-emerald-600 text-gray-900 hover:bg-emerald-700 transition"
        >
          + Thêm khuyến mãi
        </button>
      </div>

      <div class="flex flex-col md:flex-row md:items-center gap-3">
  <!-- Search -->
  <input
    v-model.trim="filters.keyword"
    type="text"
    placeholder="Tìm theo mã hoặc tên..."
    class="w-full md:w-80 h-10 px-4 border border-gray-300 rounded-lg
           focus:outline-none focus:ring-2 focus:ring-emerald-500"
  />

  <!-- Status -->
  <select
    v-model="filters.status"
    class="w-full md:w-56 h-10 px-4 border border-gray-300 rounded-lg bg-white
           focus:outline-none focus:ring-2 focus:ring-emerald-500"
  >
    <option value="">Tất cả trạng thái</option>
    <option value="published">Đã xuất bản</option>
    <option value="draft">Nháp</option>
  </select>
</div>

      <!-- TABLE -->
      <div class="bg-white rounded-xl shadow overflow-hidden">
        <PromotionTable
          :promotions="paginatedPromotions"
          :loading="loading"
          @edit="editPromotion"
          @delete="deletePromotion"
        />
      </div>

      <!-- PAGINATION -->
      <div class="flex justify-center">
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
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import PromotionTable from '../components/PromotionTable.vue'
import FancyPagination from '@/components/pagination/FancyPagination.vue'
import promotionService from '../services/promotion.service'

/* ================= STATE ================= */

const router = useRouter()

const allPromotions = ref([]) // DATA GỐC
const loading = ref(false)
const page = ref(1)

const filters = ref({
  keyword: '',
  status: ''
})

const LIMIT = 10

/* ================= LOAD DATA (LOAD 1 LẦN) ================= */

const loadPromotions = async () => {
  try {
    loading.value = true

    const res = await promotionService.getAll({
      page: 1,
      limit: 9999 // load toàn bộ để filter client
    })

    allPromotions.value = res.data || []

  } catch (err) {
    console.error('Lỗi tải khuyến mãi:', err)
    allPromotions.value = []
  } finally {
    loading.value = false
  }
}

onMounted(loadPromotions)

/* ================= FILTER GIỐNG CATEGORY ================= */

const filteredPromotions = computed(() => {
  let data = allPromotions.value

  // filter status
  if (filters.value.status) {
    data = data.filter(p => p.status === filters.value.status)
  }

  // search keyword
  if (filters.value.keyword) {
    const keyword = filters.value.keyword.toLowerCase()

    data = data.filter(p =>
      p.title?.toLowerCase().includes(keyword) ||
      p.code?.toLowerCase().includes(keyword)
    )
  }

  return data
})

/* ================= PAGINATION SAU FILTER ================= */

const totalPages = computed(() => {
  return Math.ceil(filteredPromotions.value.length / LIMIT) || 1
})

const paginatedPromotions = computed(() => {
  const start = (page.value - 1) * LIMIT
  const end = start + LIMIT
  return filteredPromotions.value.slice(start, end)
})

/* reset page khi filter thay đổi */
watch(filters, () => {
  page.value = 1
}, { deep: true })

/* ================= ACTION ================= */

const handlePageChange = (newPage) => {
  page.value = newPage
}

const createPromotion = () => {
  router.push('/admin/promotions/create')
}

const editPromotion = (id) => {
  router.push(`/admin/promotions/${id}/edit`)
}

const deletePromotion = async (id) => {
  if (!confirm('Bạn có chắc muốn xóa khuyến mãi này?')) return

  await promotionService.remove(id)

  // cập nhật local state (không cần gọi lại API)
  allPromotions.value = allPromotions.value.filter(p => (p._id || p.id) !== id)
}
</script>
