<template>
  <div class="bg-white rounded-xl shadow-sm p-6">
    <h3 class="text-lg font-semibold text-gray-800 mb-4">
      Sản phẩm bán chạy
    </h3>

    <div class="space-y-4">
      <div
        v-for="product in products"
        :key="product._id"
        class="flex items-center justify-between "
      >
        <div class="flex items-center gap-4">
          <img
            :src="getImage(product)"
            alt="product"
            class="w-12 h-12 object-cover rounded-lg "
            @error="setFallback"
          />

          <div>
            <p class="font-medium text-gray-900">
              {{ product.name }}
            </p>

            <p class="text-xs text-gray-500">
              {{ product.category?.name || 'Không có danh mục' }}
            </p>
          </div>
        </div>

        <div class="text-right">
          <p class="font-semibold text-gray-900">
            {{ product.sold }} đã bán
          </p>

          <p class="text-xs text-gray-500">
            {{ formatPrice(product.revenue) }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

defineProps({
  products: {
    type: Array,
    default: () => []
  }
})

const API_URL = "http://localhost:5000"

function getImage(product) {

  if (!product) return "/no-image.png"

  // ưu tiên image
  if (product.image) {

    if (product.image.startsWith("http"))
      return product.image

    return API_URL + product.image
  }

  // fallback images[]
  if (product.images && product.images.length) {

    if (product.images[0].startsWith("http"))
      return product.images[0]

    return API_URL + product.images[0]
  }

  return "/no-image.png"
}

function setFallback(e) {
  e.target.src = "/no-image.png"
}

function formatPrice(v) {
  return v?.toLocaleString('vi-VN') + '₫'
}

</script>