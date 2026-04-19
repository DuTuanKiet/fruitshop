<template>

  <div class="border rounded-xl p-5 space-y-4">

    <div
      v-for="item in normalizedItems"
      :key="item._id"
      class="flex justify-between items-center"
    >

      <!-- LEFT -->
      <div class="flex items-center gap-3">

        <!-- IMAGE -->
        <img
          :src="getImage(item.image)"
          class="w-12 h-12 rounded-lg object-cover border"
        />

        <div>
          <p class="font-medium">
            {{ item.name }}
          </p>

          <p class="text-sm text-gray-500">
            SL: {{ item.quantity }}
          </p>
        </div>

      </div>

      <!-- RIGHT -->
      <p class="font-medium">
        {{ format(item.price * item.quantity) }}
      </p>

    </div>

    <hr>

    <div class="flex justify-between font-semibold">
      <p>Tổng tiền</p>
      <p>
        {{ format(totalComputed) }}
      </p>
    </div>

  </div>

</template>

<script setup>
import { computed } from "vue"

const props = defineProps({
  items: Array,
  total: Number
})

/* ================= IMAGE ================= */

const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_URL || "http://localhost:5000"

function getImage(img) {
  if (!img) return "/no-image.png"

  if (img.startsWith("http")) return img

  if (!img.startsWith("/")) img = "/" + img

  return IMAGE_BASE_URL + img
}

/* ================= NORMALIZE ================= */

const normalizedItems = computed(() => {
  if (!Array.isArray(props.items)) return []

  return props.items.map(item => {
    const product = item.productId || {}

    return {
      _id: item._id || product._id,

      name:
        item.name ||
        product.name ||
        item.boxName || // 👉 hỗ trợ giftbox
        "Sản phẩm",

      price: Number(
        item.price ||
        product.price ||
        item.totalPrice || // 👉 giftbox
        0
      ),

      quantity: Number(item.quantity) || 1,

      image:
        item.image ||
        product.image ||
        product.images?.[0] ||
        item.images?.[0] ||
        ""
    }
  })
})

/* ================= TOTAL ================= */

const totalComputed = computed(() => {
  // ưu tiên total từ props nếu có
  if (props.total) return props.total

  return normalizedItems.value.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  )
})

/* ================= FORMAT ================= */

function format(v) {
  return Number(v || 0).toLocaleString("vi-VN") + "đ"
}
</script>