<template>
  <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
    <div
      v-for="(product, index) in displayProducts"
      :key="product._id + '-' + index"
      class="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 cursor-pointer"
      @click="goToDetail(product._id)"
    >
      <!-- Image -->
      <div
        class="w-full aspect-square bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center"
      >
        <img
          :src="getImage(product)"
          :alt="product.name"
          class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          @error="onImageError"
        />
      </div>

      <!-- Info -->
      <div class="mt-4 space-y-1">
        <h3 class="text-sm font-semibold text-gray-900 line-clamp-2">
          {{ product.name }}
        </h3>

        <div class="flex items-center gap-2">
          <span class="text-emerald-600 font-bold text-sm">
            {{ formatPrice(product.price || product.discountPrice || 0) }}
          </span>
          <span
            v-if="product.originalPrice && product.originalPrice > (product.price || product.discountPrice)"
            class="text-gray-400 line-through text-xs"
          >
            {{ formatPrice(product.originalPrice) }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import noImage from '@/assets/images/no-image.png'

const props = defineProps({
  products: {
    type: Array,
    required: true,
    default: () => []
  }
})

const router = useRouter()

/* ===================== CONFIG ===================== */
const BASE_IMAGE_URL =
  import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000'

/* ===================== IMAGE ===================== */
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

/* ===================== NAVIGATION ===================== */
function goToDetail(id) {
  if (!id) return
  router.push(`/products/${id}`)
}

/* ===================== FORMAT ===================== */
function formatPrice(value) {
  if (!value) return '0₫'
  return Number(value).toLocaleString('vi-VN') + '₫'
}

/* ===================== DISPLAY PRODUCTS (Shopee-style) ===================== */
/* Nếu sản phẩm quá đồng nhất hoặc guest → random 6 sản phẩm */
const displayProducts = computed(() => {
  if (!props.products || !props.products.length) return []

  // ✅ giữ nguyên thứ tự từ BE (QUAN TRỌNG)
  return [...props.products].slice(0, 6)
})
</script>