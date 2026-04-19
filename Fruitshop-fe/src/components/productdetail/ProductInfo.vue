<template>
  <div class="space-y-12">
    <!-- Title -->
    <div>
      <h1
        class="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight text-center lg:text-left"
      >
        {{ product.name }}
      </h1>

      <!-- Rating -->
      <div class="flex items-center justify-center lg:justify-start gap-3 mt-4 text-sm">
        <div class="flex items-center gap-1 text-amber-400">
          <svg
            v-for="i in 5"
            :key="i"
            :class="['w-5 h-5', i <= Math.round(product.rating || 0) ? 'fill-current' : 'fill-gray-300']"
            viewBox="0 0 20 20"
          >
            <path
              d="M10 15l-5.878 3.09L5.5 11.545.122 7.41l6.06-.88L10 1l3.818 5.53 6.06.88-5.378 4.135 1.378 6.545z"
            />
          </svg>
        </div>
        <span class="text-gray-600">
          {{ product.rating || 0 }} · {{ product.reviewCount || 0 }} đánh giá
        </span>
      </div>
    </div>

    <!-- Price -->
    <div class="flex flex-wrap items-center justify-center lg:justify-start gap-5">
      <span class="text-4xl font-bold text-emerald-600">
        {{ format(finalPrice) }}
      </span>

      <span v-if="hasDiscount" class="text-xl line-through text-gray-400">
        {{ format(product.price) }}
      </span>

      <span
        v-if="hasDiscount"
        class="px-3 py-1 rounded-full bg-red-100 text-red-600 text-sm font-semibold"
      >
        -{{ discountPercent }}%
      </span>
    </div>

    <!-- Stock -->
    <div class="text-sm text-gray-600">
      Tình trạng:
      <span
        :class="product.stock > 0
          ? 'text-emerald-600 font-medium'
          : 'text-red-500 font-medium'"
      >
        {{ product.stock > 0 ? 'Còn hàng' : 'Hết hàng' }}
      </span>
      <span v-if="product.stock > 0"> · {{ product.stock }} sản phẩm</span>
    </div>

    <!-- Short description -->
    <p class="text-gray-700 leading-relaxed text-lg max-w-2xl">
      {{ product.shortDescription || product.description }}
    </p>

    <!-- Quantity -->
    <div class="flex items-center gap-5">
      <span class="font-medium text-gray-800">Số lượng:</span>
      <div class="flex items-center rounded-full bg-gray-100 overflow-hidden shadow-inner">
        <button
          @click="decrease"
          :disabled="quantity <= 1"
          class="w-10 h-10 flex items-center justify-center text-lg text-gray-700 hover:bg-gray-200 transition disabled:opacity-40"
        >
          −
        </button>
        <input
          type="number"
          v-model.number="quantity"
          min="1"
          :max="product.stock"
          class="w-14 h-10 text-center bg-transparent focus:outline-none text-base font-semibold text-gray-900"
        />
        <button
          @click="increase"
          :disabled="quantity >= product.stock"
          class="w-10 h-10 flex items-center justify-center text-lg text-gray-700 hover:bg-gray-200 transition disabled:opacity-40"
        >
          +
        </button>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex flex-col sm:flex-row gap-4 pt-4">
      <!-- Add to cart -->
      <button
        :disabled="product.stock === 0 || loading"
        @click="handleAddToCart"
        class="flex-1 py-3.5 rounded-xl border border-emerald-600 font-semibold text-base
               text-emerald-700 bg-white hover:bg-emerald-50 transition shadow-sm
               disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {{ loading ? 'Đang thêm...' : 'Thêm vào giỏ hàng' }}
      </button>

      <!-- Buy now -->
      <button
        :disabled="product.stock === 0 || loading"
        @click="handleBuyNow"
        class="flex-1 py-3.5 rounded-xl font-semibold text-base
               bg-emerald-600 text-emerald-700 hover:bg-emerald-700 transition shadow-md
               disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {{ loading ? 'Đang xử lý...' : 'Mua ngay' }}
      </button>
    </div>

    <!-- Support -->
    <div class="mt-6 text-sm text-gray-600 text-center lg:text-left">
      Cần hỗ trợ? Liên hệ
      <span class="font-semibold text-emerald-600">Hotline 24/7</span>
      hoặc chat trực tuyến để được tư vấn nhanh chóng.
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const emit = defineEmits(['add-to-cart', 'buy-now'])

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const quantity = ref(1)
const loading = ref(false)

function increase() {
  if (quantity.value < props.product.stock) quantity.value++
}

function decrease() {
  if (quantity.value > 1) quantity.value--
}

const hasDiscount = computed(() => {
  return (
    props.product.discountPrice &&
    props.product.price &&
    props.product.discountPrice < props.product.price
  )
})

const finalPrice = computed(() => {
  return hasDiscount.value ? props.product.discountPrice : props.product.price
})

const discountPercent = computed(() => {
  if (!hasDiscount.value) return 0
  return Math.round(
    ((props.product.price - props.product.discountPrice) / props.product.price) * 100
  )
})

function format(value) {
  if (!value) return '0₫'
  return Number(value).toLocaleString('vi-VN') + '₫'
}

async function handleAddToCart() {
  loading.value = true
  try {
    emit('add-to-cart', props.product, quantity.value)
  } finally {
    loading.value = false
  }
}

async function handleBuyNow() {
  loading.value = true
  try {
    emit('buy-now', props.product, quantity.value)
  } finally {
    loading.value = false
  }
}
</script>
