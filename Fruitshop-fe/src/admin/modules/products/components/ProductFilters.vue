<template>
  <div class="bg-white p-4 rounded-xl shadow flex flex-col md:flex-row gap-4">
    <!-- Search -->
    <input
      v-model="filters.keyword"
      type="text"
      placeholder="Tìm theo tên sản phẩm..."
      class="w-full md:w-1/4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
      @keyup.enter="emitFilter"
    />

    <!-- Category -->
    <select
      v-model="filters.categoryId"
      class="w-full md:w-1/4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
      @change="emitFilter"
    >
      <option value="">Tất cả danh mục</option>
      <option
        v-for="cat in categories"
        :key="cat._id"
        :value="cat._id"
      >
        {{ cat.name }}
      </option>
    </select>

    <!-- Status -->
    <select
      v-model="filters.status"
      class="w-full md:w-1/4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
      @change="emitFilter"
    >
      <option value="">Tất cả trạng thái</option>
      <option value="active">Đang bán</option>
      <option value="inactive">Ngừng bán</option>
    </select>

    <!-- Price sort -->
    <select
      v-model="filters.sort"
      class="w-full md:w-1/4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
      @change="emitFilter"
    >
      <option value="">Sắp xếp</option>
      <option value="price_asc">Giá tăng dần</option>
      <option value="price_desc">Giá giảm dần</option>
      <option value="newest">Mới nhất</option>
    </select>

    <!-- Button -->
    <button
      @click="emitFilter"
      class="px-5 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
    >
      Lọc
    </button>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import categoryService from '@/admin/modules/categories/services/category.service'

const emit = defineEmits(['filter'])

const filters = reactive({
  keyword: '',
  categoryId: '',
  status: '',
  sort: ''
})

const categories = ref([])

async function loadCategories() {
  try {
    const res = await categoryService.getAll()
    categories.value = Array.isArray(res) ? res : res.categories || []
  } catch (err) {
    console.error('❌ Load categories error:', err)
  }
}

function emitFilter() {
  emit('filter', { ...filters })
}

onMounted(loadCategories)
</script>
