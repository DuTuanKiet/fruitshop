<template>
  <article
    class="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
  >
    <!-- Ảnh -->
    <div class="relative h-52 overflow-hidden">
      <img
        :src="imageSrc"
        :alt="promotion.title"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        @error="onImageError"
      />

      <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

      <span
        class="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow"
      >
        Khuyến mãi
      </span>
    </div>

    <!-- Nội dung -->
    <div class="p-6 flex flex-col justify-between h-[220px]">
      <div>
        <h3 class="text-lg font-bold text-gray-900 leading-snug mb-2 line-clamp-2">
          {{ promotion.title }}
        </h3>

        <p class="text-sm text-gray-600 leading-relaxed line-clamp-3">
          {{ promotion.excerpt }}
        </p>
      </div>

      <div class="mt-6 flex items-center justify-between text-sm">
        <span class="text-gray-400">
          {{ formatDate(promotion.publishedAt) }}
        </span>

        <router-link
          :to="`/promotion/${promotion._id}`"
          class="text-emerald-600 font-semibold hover:underline flex items-center gap-1"
        >
          Xem chi tiết →
        </router-link>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import noImage from '@/assets/images/no-image.png'

const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000'

const props = defineProps({
  promotion: {
    type: Object,
    required: true
  }
})

/* ================= IMAGE ================= */
function resolveImage(img) {
  if (!img) return noImage
  if (img.startsWith('http')) return img
  return IMAGE_BASE_URL + img
}

const imageSrc = computed(() => resolveImage(props.promotion.image))

function onImageError(e) {
  e.target.src = noImage
}

/* ================= FORMAT ================= */
function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('vi-VN')
}
</script>