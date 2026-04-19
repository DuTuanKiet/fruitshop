<template>
  <div
    class="group bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 text-center hover:-translate-y-1"
  >
    <img
      :src="product.image"
      :alt="product.name"
      class="w-full h-40 object-cover rounded-xl mb-3 group-hover:scale-105 transition-transform duration-300"
    />

    <h4 class="text-lg font-semibold text-gray-800 line-clamp-1">
      {{ product.name }}
    </h4>

    <p class="text-green-600 font-bold mt-1 mb-3">
      {{ product.price.toLocaleString() }} đ
    </p>

    <div class="flex justify-center gap-3">
      <!-- Nút Xem -->
      <button
        @click="handleView"
        class="px-4 py-1.5 text-sm rounded-lg border border-green-600 text-green-600 hover:bg-green-50 transition"
      >
        Xem
      </button>

      <!-- Nút Thêm giỏ -->
      <button
        @click="handleAddToCart"
        class="px-4 py-1.5 text-sm rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
      >
        Thêm giỏ
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import behaviorService from '../../services/behavior.service'

const props = defineProps({ product: Object })
const router = useRouter()

function handleView() {
  // Track hành vi xem
  behaviorService.track({
    userId: localStorage.getItem('userId'),
    productId: props.product._id,
    action: 'view'
  })

  // Chuyển sang trang chi tiết
  router.push(`/products/${props.product._id}`)
}

function handleAddToCart() {
  behaviorService.track({
    userId: localStorage.getItem('userId'),
    productId: props.product._id,
    action: 'add_to_cart'
  })

  // Sau này bạn có thể emit sự kiện hoặc gọi store/cart service ở đây
}
</script>
