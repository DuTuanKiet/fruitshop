<template>
  <AdminLayout>
    <div class="p-4 sm:p-6 space-y-6">

      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 class="text-xl sm:text-2xl font-semibold text-gray-800">
          Quản lý sản phẩm
        </h1>

        <router-link
          to="/admin/products/create"
          class="px-4 py-2 sm:px-5 sm:py-2 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition text-sm sm:text-base"
        >
          + Thêm sản phẩm
        </router-link>
      </div>

      <ProductFilters @filter="load" />

      <!-- TABLE -->
      <ProductTable
        :products="paginatedProducts"
        :loading="loading"
        @edit="goEdit"
        @delete="confirmDelete"
      />

      <!-- PAGINATION -->
      <FancyPagination
        v-if="totalPages > 1"
        :currentPage="currentPage"
        :totalPages="totalPages"
        @update:page="currentPage = $event"
      />

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import ProductTable from '@/admin/modules/products/components/ProductTable.vue'
import ProductFilters from '@/admin/modules/products/components/ProductFilters.vue'
import FancyPagination from '@/components/pagination/FancyPagination.vue'

import productService from '@/admin/modules/products/services/product.service'

const router = useRouter()

const products = ref([])
const loading = ref(false)

/* ================= PAGINATION ================= */

const currentPage = ref(1)
const pageSize = 10

const totalPages = computed(() => {
  return Math.ceil(products.value.length / pageSize)
})

const paginatedProducts = computed(() => {

  const start = (currentPage.value - 1) * pageSize
  const end = start + pageSize

  return products.value.slice(start, end)

})

/* ================= LOAD DATA ================= */

async function load(params = {}) {

  loading.value = true

  try {

    const res = await productService.getAll(params)

    console.log('📦 FE nhận data:', res)

    products.value = Array.isArray(res.products) ? res.products : []

    currentPage.value = 1

  } catch (err) {

    console.error('❌ FE load error:', err)
    products.value = []

  } finally {

    loading.value = false

  }

}

/* ================= ACTION ================= */

function goEdit(product) {

  const id = product._id
  router.push(`/admin/products/${id}/edit`)

}

async function confirmDelete(product) {

  const id = product._id

  if (!confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) return

  try {

    await productService.delete(id)

    load()

  } catch (err) {

    console.error('❌ Delete error:', err)
    alert('Xóa sản phẩm thất bại')

  }

}

onMounted(load)

</script>