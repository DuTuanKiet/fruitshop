<template>
  <AdminLayout>
    <div class="space-y-6">

      <!-- HEADER + FILTER -->
      <div class="bg-white p-5 rounded-2xl shadow-sm space-y-4">

        <div>
          <h2 class="text-2xl font-semibold text-gray-900">
            Quản lý người dùng
          </h2>
          <p class="text-sm text-gray-500">
            Quản trị tài khoản, phân quyền và trạng thái người dùng
          </p>
        </div>

        <!-- FILTER BAR -->
<div class="flex flex-col md:flex-row md:items-center gap-3">

  <!-- SEARCH -->
  <div class="w-full md:w-80">
    <input
      v-model.trim="filters.keyword"
      type="text"
      placeholder="Tìm theo tên, username, email hoặc SĐT..."
      class="w-full h-10 px-4 border border-gray-300 rounded-lg
             focus:outline-none focus:ring-2 focus:ring-emerald-500
             transition"
    />
  </div>

  <!-- STATUS -->
  <select
    v-model="filters.status"
    class="w-full md:w-56 h-10 px-4 border border-gray-300 rounded-lg bg-white
           focus:outline-none focus:ring-2 focus:ring-emerald-500
           transition"
  >
    <option value="">Tất cả trạng thái</option>
    <option value="active">Đang hoạt động</option>
    <option value="inactive">Đã khóa</option>
  </select>

</div>
      </div>

      <!-- TABLE -->
      <UserTable
        :users="paginatedUsers"
        :loading="loading"
        @view="viewUser"
        @toggleStatus="toggleStatus"
      />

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
import UserTable from '../components/UserTable.vue'
import FancyPagination from '@/components/pagination/FancyPagination.vue'
import userService from '../services/user.service'

const router = useRouter()

/* ================= STATE ================= */

const allUsers = ref([])
const loading = ref(true)
const page = ref(1)
const LIMIT = 10

const filters = ref({
  keyword: '',
  status: ''
})

/* ================= LOAD DATA ================= */

const loadUsers = async () => {
  loading.value = true
  try {
    const res = await userService.getAll()
    allUsers.value = res || []
  } catch (err) {
    console.error('Lỗi tải user:', err)
    allUsers.value = []
  } finally {
    loading.value = false
  }
}

onMounted(loadUsers)

/* ================= HELPER: SEARCH KHÔNG DẤU ================= */

const normalize = (str) =>
  (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

/* ================= FILTER ================= */

const filteredUsers = computed(() => {
  let data = [...allUsers.value]

  // FILTER TRẠNG THÁI
  if (filters.value.status) {
    const isActive = filters.value.status === 'active'
    data = data.filter(u => u.isActive === isActive)
  }

  // SEARCH KEYWORD
  if (filters.value.keyword) {
    const keyword = normalize(filters.value.keyword)

    data = data.filter(u =>
      normalize(u.name).includes(keyword) ||
      normalize(u.username).includes(keyword) ||
      normalize(u.email).includes(keyword) ||
      normalize(u.phone).includes(keyword) ||
      normalize(u.role).includes(keyword) ||
      normalize(u._id).includes(keyword)
    )
  }

  return data
})

/* ================= PAGINATION ================= */

const totalPages = computed(() =>
  Math.ceil(filteredUsers.value.length / LIMIT) || 1
)

const paginatedUsers = computed(() => {
  const start = (page.value - 1) * LIMIT
  return filteredUsers.value.slice(start, start + LIMIT)
})

watch(filters, () => {
  page.value = 1
}, { deep: true })

const handlePageChange = (p) => page.value = p

/* ================= ACTION ================= */

const viewUser = (id) => {
  router.push(`/admin/users/${id}`)
}

const toggleStatus = async (id) => {
  await userService.toggleStatus(id)

  const index = allUsers.value.findIndex(u => (u._id || u.id) === id)
  if (index !== -1) {
    allUsers.value[index].isActive = !allUsers.value[index].isActive
  }
}
</script>
