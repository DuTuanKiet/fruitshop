<template>
  <div class="space-y-4">
    <div
      v-for="p in products"
      :key="p._id"
      class="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition"
    >
      <div class="flex items-center gap-3">
        <img
          :src="getImage(p)"
          @error="setFallback"
          class="w-10 h-10 rounded-lg object-cover border"
        />

        <div>
          <p class="text-sm font-medium text-gray-800">
            {{ p.name }}
          </p>

          <p class="text-xs text-gray-500">
            {{ p.category?.name || p.category || "Không có danh mục" }}
          </p>
        </div>
      </div>

      <div class="text-right">
        <p class="text-sm font-semibold text-gray-800">
          {{ p.score }}
        </p>

        <p class="text-xs text-gray-400">
          Điểm gợi ý
        </p>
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

/*
  Fix lấy ảnh:
  - ưu tiên image
  - fallback images[0]
  - xử lý http và local path
*/
function getImage(product) {

  if (!product) return "/no-image.png"

  if (product.image) {

    if (product.image.startsWith("http"))
      return product.image

    return API_URL + product.image
  }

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

</script>