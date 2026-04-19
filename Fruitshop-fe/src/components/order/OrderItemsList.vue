<template> 
  <div class="bg-white rounded-xl shadow-sm border p-5 space-y-4">
    <h2 class="text-lg font-semibold text-gray-800 mb-2">Sản phẩm</h2>

    <div
      v-for="item in items"
      :key="item._id || item.productId"
      class="flex gap-4 border-b last:border-b-0 pb-4"
    >
      <!-- IMAGE -->
      <img
        :src="getImage(item)"
        class="w-20 h-20 rounded-lg border object-cover bg-gray-50"
      />

      <!-- INFO -->
      <div class="flex-1">
        <h3 class="font-medium text-gray-800">
          {{ item.name || "Sản phẩm" }}
        </h3>

        <p class="text-sm text-gray-500">
          Số lượng: {{ item.quantity || 1 }}
        </p>

        <p class="text-sm text-gray-500">
          Giá: {{ formatPrice(item.price) }}
        </p>

        <!-- 👉 FIX: hiển thị giftbox -->
        <div
          v-if="item.items && item.items.length"
          class="mt-2 text-xs text-gray-400"
        >
          🎁 Giỏ quà gồm:
          <ul class="list-disc ml-4 mt-1">
            <li v-for="sub in item.items" :key="sub._id">
              {{ sub.name }}
            </li>
          </ul>
        </div>
      </div>

      <!-- TOTAL -->
      <div class="font-semibold text-gray-900">
        {{ formatPrice((item.price || 0) * (item.quantity || 1)) }}
      </div>
    </div>
  </div>
</template>

<script setup>

/* ================= PROPS ================= */
defineProps({
  items: {
    type: Array,
    required: true
  }
})

/* ================= IMAGE ================= */

const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_URL || "http://localhost:5000"

function getImage(item) {
  let img =
    item?.image ||
    item?.images?.[0] ||
    item?.productId?.image ||
    item?.productId?.images?.[0] ||
    null

  if (!img) return "/no-image.png"

  if (img.startsWith("http")) return img

  if (!img.startsWith("/")) img = "/" + img

  return IMAGE_BASE_URL + img
}

/* ================= PRICE ================= */

function formatPrice(price) {
  return (price || 0).toLocaleString('vi-VN') + '₫'
}

</script>