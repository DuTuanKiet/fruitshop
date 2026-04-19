<template>
  <AdminLayout>
    <div class="p-6 space-y-6">

      <!-- HEADER -->
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-semibold text-gray-900">
            Quản lý danh mục
          </h2>
          <p class="text-sm text-gray-500">
            Tạo, chỉnh sửa và tìm kiếm danh mục
          </p>
        </div>

        <button
          @click="openCreate"
          class="px-5 py-2 rounded-xl bg-emerald-600 text-gray-900 hover:bg-emerald-700 transition"
        >
          + Thêm danh mục
        </button>
      </div>

      <!-- FILTER -->
<div class="flex flex-col md:flex-row md:items-center gap-3">
  <!-- Search -->
  <input
    v-model.trim="search"
    type="text"
    placeholder="Tìm kiếm theo tên..."
    class="w-full md:w-80 h-10 px-4 border border-gray-300 rounded-lg
           focus:outline-none focus:ring-2 focus:ring-emerald-500"
  />

  <!-- Type -->
  <select
    v-model="filterType"
    class="w-full md:w-56 h-10 px-4 border border-gray-300 rounded-lg bg-white
           focus:outline-none focus:ring-2 focus:ring-emerald-500"
  >
    <option value="">Tất cả loại</option>
    <option value="product">Danh mục sản phẩm</option>
    <option value="price">Danh mục theo giá</option>
  </select>
</div>

      <!-- TABLE -->
      <div class="bg-white rounded-xl shadow overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-gray-100 text-gray-600">
            <tr>
              <th class="px-4 py-3 text-left">Tên</th>
              <th class="px-4 py-3 text-left">Loại</th>
              <th class="px-4 py-3 text-left">Khoảng giá</th>
              <th class="px-4 py-3 text-right">Hành động</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="cat in filteredCategories" :key="cat._id">
              <td class="px-4 py-3">{{ cat.name }}</td>

              <td class="px-4 py-3">
                {{ cat.type === 'price' ? 'Giá' : 'Sản phẩm' }}
              </td>

              <td class="px-4 py-3">
                <span v-if="cat.type === 'price'">
                  {{ formatPrice(cat.minPrice) }} –
                  {{ formatPrice(cat.maxPrice) }}
                </span>
                <span v-else>—</span>
              </td>

              <td class="px-4 py-3 text-right space-x-2">
                <button
                  @click="edit(cat)"
                  class="px-3 py-1 bg-blue-100 text-blue-700 rounded"
                >
                  Sửa
                </button>

                <button
                  @click="remove(cat._id)"
                  class="px-3 py-1 bg-red-100 text-red-700 rounded"
                >
                  Xóa
                </button>
              </td>
            </tr>

            <tr v-if="!filteredCategories.length">
              <td colspan="4" class="py-6 text-center text-gray-500">
                Không có danh mục nào.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- MODAL -->
      <CategoryFormModal
        :open="showModal"
        :category="selected"
        @close="close"
        @saved="handleSaved"
      />
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import CategoryFormModal from '@/admin/modules/categories/components/CategoryFormModal.vue'
import categoryService from '@/admin/modules/categories/services/category.service'

const categories = ref([])
const showModal = ref(false)
const selected = ref(null)
const search = ref('')
const filterType = ref('')

/* LOAD DB */
const fetchCategories = async () => {
  categories.value = await categoryService.getAll()
}

onMounted(fetchCategories)

/* FILTER */
const filteredCategories = computed(() => {
  let data = categories.value

  if (filterType.value) {
    data = data.filter(c => c.type === filterType.value)
  }

  if (search.value) {
    const keyword = search.value.toLowerCase()
    data = data.filter(c =>
      c.name?.toLowerCase().includes(keyword)
    )
  }

  return data
})

/* MODAL */
const openCreate = () => {
  selected.value = null
  showModal.value = true
}

const edit = (cat) => {
  selected.value = { ...cat }
  showModal.value = true
}

const close = () => {
  showModal.value = false
  selected.value = null
}

/* 🔥 SAVE → CALL API REAL */
const handleSaved = async (payload) => {
  try {
    if (payload._id) {
      await categoryService.update(payload._id, payload)
    } else {
      await categoryService.create(payload)
    }

    await fetchCategories() // luôn sync DB
    close()
  } catch (err) {
    console.error('Lưu lỗi:', err)
  }
}

/* DELETE */
const remove = async (id) => {
  if (!confirm('Bạn có chắc muốn xóa?')) return
  await categoryService.remove(id)
  await fetchCategories()
}

const formatPrice = (value) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(value || 0)
</script>
