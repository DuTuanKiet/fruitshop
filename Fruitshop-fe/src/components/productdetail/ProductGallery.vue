<template>
  <div class="w-full">
    <!-- Main image -->
    <div class="w-full h-[450px] bg-gray-100 rounded-lg overflow-hidden">
      <img
        :src="currentImage"
        @error="onMainImageError"
        class="w-full h-full object-cover"
        alt="Product image"
      />
    </div>

    <!-- Thumbnails -->
    <div
      v-if="images.length > 1"
      class="flex gap-3 mt-4 overflow-x-auto"
    >
      <button
        v-for="(img, index) in images"
        :key="index"
        @click="setMainImage(img)"
        class="w-20 h-20 border rounded-md overflow-hidden flex-shrink-0"
        :class="currentImage === img ? 'border-emerald-500' : 'border-gray-300'"
      >
        <img
          :src="resolveImage(img)"
          @error="onThumbError($event)"
          class="w-full h-full object-cover"
          alt="Thumbnail"
        />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import noImage from '@/assets/images/no-image.png'

const BASE_IMAGE_URL =
  import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000'

const props = defineProps({
  images: {
    type: Array,
    default: () => []
  }
})

const currentImage = ref(noImage)

function onThumbError(e) {
  e.target.src = noImage
}

/* ✅ FIX CHUẨN URL */
function resolveImage(img) {
  if (!img) return noImage
  if (img.startsWith('http')) return img

  if (!img.startsWith('/')) img = '/' + img

  return BASE_IMAGE_URL + img
}

function setMainImage(img) {
  currentImage.value = resolveImage(img)
}

function onMainImageError(e) {
  e.target.src = noImage
}

watch(
  () => props.images,
  (newImages) => {
    if (Array.isArray(newImages) && newImages.length > 0) {
      currentImage.value = resolveImage(newImages[0])
    } else {
      currentImage.value = noImage
    }
  },
  { immediate: true }
)
</script>