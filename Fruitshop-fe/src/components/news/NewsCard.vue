<template>
  <RouterLink :to="`/news/${news._id}`" class="group block">
    <article
      class="relative h-[420px] rounded-[28px] overflow-hidden
             bg-neutral-900 shadow-xl
             transition-all duration-700 ease-out
             hover:-translate-y-2 hover:shadow-2xl"
    >
      <!-- BACKGROUND IMAGE -->
      <img
        :src="imageSrc"
        :alt="news.title"
        class="absolute inset-0 w-full h-full object-cover
               transition-transform duration-[1200ms]
               group-hover:scale-110"
        @error="onImageError"
      />

      <!-- DARK OVERLAY -->
      <div
        class="absolute inset-0 bg-gradient-to-t
               from-black/80 via-black/40 to-black/10"
      ></div>

      <!-- GLASS CONTENT -->
      <div
        class="absolute inset-x-0 bottom-0
               backdrop-blur-xl bg-white/10
               border-t border-white/20
               p-6"
      >
        <!-- CATEGORY + DATE -->
        <div class="flex items-center justify-between mb-3">
          <span
            class="px-3 py-1 rounded-full text-xs font-semibold
                   bg-emerald-500/90 text-white"
          >
            {{ news.category || 'Tin tức' }}
          </span>

          <span class="text-xs text-gray-300">
            {{ formatDate(news.publishedAt) }}
          </span>
        </div>

        <!-- TITLE -->
        <h3
          class="text-lg font-bold text-white leading-snug
                 line-clamp-2 mb-2"
        >
          {{ news.title }}
        </h3>

        <!-- EXCERPT -->
        <p
          class="text-sm text-gray-200/90 line-clamp-2 mb-4"
        >
          {{ news.excerpt }}
        </p>

        <!-- CTA -->
        <div
          class="inline-flex items-center gap-2
                 text-sm font-semibold text-emerald-400"
        >
          Xem chi tiết
          <svg
            class="w-4 h-4 transition-transform duration-300
                   group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </article>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import noImage from '@/assets/images/no-image.png'

const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000'

const props = defineProps({
  news: Object
})

const imageSrc = computed(() => {
  if (!props.news.image) return noImage
  if (props.news.image.startsWith('http')) return props.news.image
  return IMAGE_BASE_URL + props.news.image
})

function onImageError(e) {
  e.target.src = noImage
}

function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('vi-VN')
}
</script>