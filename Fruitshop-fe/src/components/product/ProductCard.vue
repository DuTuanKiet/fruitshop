<template>
  <RouterLink
    :to="productLink"
    class="group block bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition duration-300"
  >
    <!-- IMAGE -->
    <div class="relative aspect-[4/3] bg-gray-100 overflow-hidden">
      <img
        :src="imageUrl"
        alt="product image"
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        @error="onImgError"
      />

      <!-- Discount badge -->
      <div
        v-if="hasDiscount"
        class="absolute top-3 left-3 bg-red-500 text-gray-900 text-xs font-medium px-2.5 py-1 rounded-md"
      >
        -{{ discountPercent }}%
      </div>
    </div>

    <!-- CONTENT -->
    <div class="px-4 py-4 flex flex-col gap-3">
      <!-- Name -->
      <h3
        class="text-center text-gray-900 text-lg md:text-xl font-semibold tracking-tight leading-snug line-clamp-2 group-hover:text-emerald-600 transition-colors duration-200"
      >
        {{ product.name }}
      </h3>

      <!-- Price -->
      <div class="flex items-center justify-between">
        <div class="flex flex-col">
          <span class="text-lg font-semibold text-gray-900">
            {{ formatPrice(product.discountPrice || product.price) }}
          </span>
          <span
            v-if="hasDiscount"
            class="text-xs text-gray-400 line-through"
          >
            {{ formatPrice(product.price) }}
          </span>
        </div>

        <span class="text-xs text-gray-500">
          Đã bán {{ product.sold || 120 }}
        </span>
      </div>

      <!-- ACTIONS -->
      <div class="flex gap-2 mt-2">
        <button
          @click.stop.prevent="handleAddToCart"
          class="flex-1 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-100 transition whitespace-nowrap"
        >
          Thêm giỏ
        </button>

        <button
          @click.stop.prevent="handleBuyNow"
          class="flex-1 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-100 transition whitespace-nowrap"
        >
          Mua ngay
        </button>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from "vue-sonner"

import { cartService } from '../../services/cart.service'
import behaviorService from "@/services/behavior.service"
import noImage from '@/assets/images/no-image.png'

const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const productId = computed(() => props.product?.id || props.product?._id)
const productLink = computed(() => `/products/${productId.value}`)

const imageUrl = computed(() => {
  if (!props.product) return noImage

  let img =
    props.product?.images?.[0] ||
    props.product?.image ||
    null

  if (!img) return noImage

  if (img.startsWith('http')) return img
  if (!img.startsWith('/')) img = '/' + img

  return IMAGE_BASE_URL + img
})

const onImgError = (e) => {
  e.target.src = noImage
}

const hasDiscount = computed(() =>
  props.product?.discountPrice &&
  props.product?.price &&
  props.product.discountPrice < props.product.price
)

const discountPercent = computed(() => {
  if (!hasDiscount.value) return 0
  return Math.round(
    ((props.product.price - props.product.discountPrice) /
      props.product.price) * 100
  )
})

/* ===== ADD TO CART ===== */
const handleAddToCart = async () => {
  try {
    const userId = localStorage.getItem("userId")

    await cartService.addToCart(productId.value, 1)

    if (userId) {
      await behaviorService.track({
        userId,
        productId: productId.value,
        action: "add_to_cart"
      })
    }

    toast.success("Đã thêm vào giỏ ")

  } catch (err) {
    console.error(err)

    if (err.response?.status === 401) {
      toast.warning("Vui lòng đăng nhập")
      router.push('/login')
    } else {
      toast.error("Thêm vào giỏ thất bại ")
    }
  }
}

/* ===== BUY NOW ===== */
const handleBuyNow = async () => {
  try {
    const userId = localStorage.getItem("userId")

    if (userId) {
      await behaviorService.track({
        userId,
        productId: productId.value,
        action: "buy_now"
      })
    }

    toast("Đang chuyển đến thanh toán...")

    router.push({
      path: "/checkout",
      query: {
        buyNow: "true",
        productId: productId.value,
        quantity: 1
      }
    })

  } catch (err) {
    console.error(err)
    toast.error("Có lỗi xảy ra")
  }
}

const formatPrice = (value) => {
  if (!value) return '0 đ'
  return Number(value).toLocaleString('vi-VN') + ' đ'
}
</script>