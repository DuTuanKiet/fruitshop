<template>
  <div class="bg-white rounded-2xl shadow p-6">

    <h3 class="text-lg font-semibold text-gray-800 mb-4">
      Danh sách sản phẩm
    </h3>

    <table class="w-full text-sm">

      <thead>
        <tr class="border-b text-gray-500">
          <th class="py-2 text-left">Sản phẩm</th>
          <th class="py-2 text-left">Giá</th>
          <th class="py-2 text-left">Số lượng</th>
          <th class="py-2 text-left">Thành tiền</th>
        </tr>
      </thead>

      <tbody>

        <tr
          v-for="item in items"
          :key="item.productId + item.quantity"
          class="border-b hover:bg-gray-50"
        >

          <td class="py-3 flex items-center gap-3">

            <img
              :src="getImage(item)"
              class="w-10 h-10 rounded object-cover border"
              @error="onImgError"
            />

            <span class="font-medium">
              {{ item.name }}
            </span>

          </td>

          <td>{{ formatPrice(item.price) }}</td>

          <td>{{ item.quantity }}</td>

          <td class="font-semibold">
            {{ formatPrice(item.price * item.quantity) }}
          </td>

        </tr>

      </tbody>

    </table>

  </div>
</template>

<script setup>
import { watch } from 'vue'
import noImage from '@/assets/images/no-image.png'

const props = defineProps({
  items: {
    type: Array,
    default: () => []
  }
})

watch(
  () => props.items,
  (val) => {

    console.log("📦 Items nhận:", val)

    val.forEach((i, index) => {
      console.log(`🧾 Item ${index}:`, i)
      console.log("productId:", i.productId)
      console.log("image:", i.image)
      console.log("images:", i.images)
    })

  },
  { immediate: true }
)

const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000'

function getImage(item) {

  let img = item?.image

  console.log('Resolve image:', img)

  if (!img) return noImage

  if (img.startsWith('http')) return img

  if (!img.startsWith('/')) {
    img = '/' + img
  }

  return IMAGE_BASE_URL + img
}

function onImgError(e) {
  e.target.src = noImage
}

function formatPrice(v) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(v || 0)
}
</script>