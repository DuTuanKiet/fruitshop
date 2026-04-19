<template>
  <div class="relative w-full max-w-sm">
    <!-- Search input -->
    <div class="flex items-center bg-white border border-gray-300 rounded-lg shadow-sm focus-within:ring-2 focus-within:ring-green-500">
      <input
        v-model="query"
        @keyup.enter="search"
        @input="onInput"
        type="text"
        placeholder="Tìm kiếm sản phẩm..."
        class="w-full px-4 py-2 rounded-l-lg focus:outline-none text-gray-700"
      />
      <button
        @click="search"
        class="px-4 py-2 bg-green-600 text-white rounded-r-lg hover:bg-green-700 transition"
      >
        🔍
      </button>
    </div>

    <!-- Suggestions -->
    <div
      v-if="suggestions.length"
      class="absolute z-50 mt-2 w-full bg-white border rounded-xl shadow-xl overflow-hidden"
    >
      <div class="px-4 py-2 text-xs text-gray-500 border-b bg-gray-50">
        Gợi ý tìm kiếm
      </div>

      <div
        v-for="item in suggestions"
        :key="item._id"
        @click="goToDetail(item._id)"
        class="flex items-center gap-3 px-4 py-3 hover:bg-green-50 cursor-pointer"
      >
        <!-- IMAGE -->
        <img
          :src="getImage(item)"
          @error="onImageError"
          class="w-10 h-10 object-cover rounded-md border"
        />

        <!-- INFO -->
        <div class="flex-1">
          <div class="text-sm font-medium line-clamp-1">
            {{ item.name }}
          </div>

          <div class="text-xs text-gray-500">
            {{ item.brand || 'No brand' }}
          </div>
        </div>

        <!-- PRICE -->
        <div class="text-sm font-semibold text-green-600">
          {{ formatPrice(item.price) }}
        </div>
      </div>

      <!-- VIEW ALL -->
      <div
        @click="search"
        class="text-center py-2 text-sm text-green-600 hover:bg-green-50 cursor-pointer border-t"
      >
        Xem tất cả →
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import productService from '@/services/product.service'
import behaviorService from '@/services/behavior.service'

import noImage from '@/assets/images/no-image.png'

const query = ref('')
const suggestions = ref([])
const router = useRouter()

/* ================= IMAGE ================= */
const BASE_IMAGE_URL =
  import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000'

function resolveImage(img) {
  if (!img) return noImage

  if (img.startsWith('http')) return img

  if (img.startsWith('/')) return BASE_IMAGE_URL + img

  return BASE_IMAGE_URL + '/' + img
}

function getImage(product) {
  if (Array.isArray(product.images) && product.images.length) {
    return resolveImage(product.images[0])
  }
  if (product.image) return resolveImage(product.image)
  if (product.thumbnail) return resolveImage(product.thumbnail)
  return noImage
}

function onImageError(e) {
  e.target.src = noImage
}

/* ================= PRICE ================= */
function formatPrice(price) {
  if (!price) return '—'
  return Number(price).toLocaleString('vi-VN') + 'đ'
}

/* ================= STATE CONTROL ================= */
let debounceTimer = null
let currentRequest = 0 // ✅ chống race condition

/* ================= INPUT ================= */
function onInput() {
  clearTimeout(debounceTimer)

  debounceTimer = setTimeout(async () => {
    const requestId = ++currentRequest

    try {
      if (!query.value.trim()) {
        suggestions.value = []
        return
      }

      // ✅ FIX: dùng getAllProducts thay vì searchProducts
      const res = await productService.getAllProducts({
        search: query.value
      })

      // ❗ nếu request cũ → bỏ
      if (requestId !== currentRequest) return

      const data =
        res?.products ||
        res?.data ||
        (Array.isArray(res) ? res : [])

      // ✅ clone để Vue chắc chắn render
      suggestions.value = [...data.slice(0, 5)]

    } catch (err) {
      console.error('search error:', err)
      suggestions.value = []
    }
  }, 300)
}

/* ================= NAVIGATION ================= */
async function goToDetail(id) {
  if (!id) return

  const userId = localStorage.getItem("userId")

  if (userId) {
    try {
      await behaviorService.track({
        userId,
        productId: id,
        action: "search_click"
      })
    } catch (err) {
      console.warn("track click error", err)
    }
  }

  router.push(`/products/${id}`)
  suggestions.value = []
}

/* ================= SEARCH ================= */
async function search() {
  if (!query.value.trim()) return

  const userId = localStorage.getItem("userId")

  if (userId) {
    try {
      await behaviorService.track({
        userId,
        action: "search",
        keyword: query.value
      })
    } catch (err) {
      console.warn("track search error", err)
    }
  }

  router.push(`/recommendations?query=${query.value}`)
  suggestions.value = []
}
</script>