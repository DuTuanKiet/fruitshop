<template>
  <MainLayout>
    <!-- ================= HERO ================= -->
    <section
      v-if="news"
      class="relative h-[70vh] min-h-[520px] overflow-hidden"
    >
      <!-- Background image -->
      <img
        :src="news.image"
        class="absolute inset-0 w-full h-full object-cover
               scale-105 blur-[1px]
               transition-transform duration-[6000ms]
               ease-out hover:scale-110"
      />

      <!-- Soft light overlay -->
      <div class="absolute inset-0 bg-white/20"></div>

      <!-- Gradient overlay (LIGHT) -->
      <div
        class="absolute inset-0
               bg-gradient-to-b
               from-white/40 via-white/10 to-white/80"
      ></div>

      <!-- Hero content -->
      <div
        class="relative z-10 h-full
               max-w-5xl mx-auto px-6
               flex flex-col justify-end pb-24
               animate-hero"
      >
        <!-- Meta -->
        <div class="flex items-center gap-4 mb-5">
          <span
            class="px-4 py-1 rounded-full text-xs font-semibold
                   bg-emerald-600 text-white shadow"
          >
            Tin tức
          </span>

          <span class="text-sm text-gray-600">
            {{ formatDate(news.publishedAt) }}
          </span>
        </div>

        <!-- Title -->
        <h1
          class="text-4xl md:text-5xl xl:text-6xl
                 font-extrabold text-gray-900
                 leading-tight max-w-4xl"
        >
          {{ news.title }}
        </h1>
      </div>
    </section>

    <!-- ================= LOADING ================= -->
    <div
      v-if="loading"
      class="text-center py-40 text-gray-500"
    >
      Đang tải bài viết…
    </div>

    <!-- ================= NOT FOUND ================= -->
    <div
      v-else-if="!news"
      class="text-center py-40 text-red-500"
    >
      Không tìm thấy bài viết.
    </div>

    <!-- ================= CONTENT ================= -->
    <section
      v-else
      class="relative -mt-32 z-20"
    >
      <div
        class="max-w-3xl mx-auto px-8 py-16
               bg-white
               rounded-[36px]
               shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)]
               animate-content"
      >
        <!-- ARTICLE -->
        <article
          class="prose prose-lg prose-neutral max-w-none
                 prose-headings:font-bold
                 prose-a:text-emerald-600"
          v-html="news.content"
        ></article>

        <!-- DIVIDER -->
        <div class="my-16 border-t border-gray-200"></div>

        <!-- FOOTER -->
        <div
          class="grid grid-cols-1 md:grid-cols-3 gap-10 items-center"
        >
          <!-- BACK -->
          <RouterLink
            to="/news"
            class="inline-flex items-center gap-2
                   text-sm font-semibold text-gray-500
                   hover:text-emerald-600 transition"
          >
            ← Quay lại Tin tức
          </RouterLink>

          <!-- SHARE -->
          <div class="text-center space-y-3">
            <p class="text-xs uppercase tracking-widest text-gray-400">
              Chia sẻ bài viết
            </p>

            <div class="flex justify-center gap-4">
              <button
                v-for="icon in ['📘','🐦','🔗']"
                :key="icon"
                class="w-11 h-11 rounded-full
                       bg-gray-100 flex items-center justify-center
                       hover:bg-emerald-100 hover:scale-110
                       transition duration-300"
              >
                {{ icon }}
              </button>
            </div>
          </div>

          <!-- SOURCE -->
          <div class="flex md:justify-end">
            <a
              v-if="news.sourceUrl"
              :href="news.sourceUrl"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-2
                     px-7 py-3 rounded-full
                     bg-emerald-600 text-white
                     font-semibold
                     shadow-lg shadow-emerald-600/30
                     hover:bg-emerald-700 hover:scale-[1.03]
                     transition duration-300"
            >
              Đọc bài gốc ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import newsService from '@/services/news.service'

const route = useRoute()
const news = ref(null)
const loading = ref(true)

async function loadNews() {
  loading.value = true
  try {
    news.value = await newsService.getById(route.params.id)
  } catch (err) {
    console.error(err)
    news.value = null
  } finally {
    loading.value = false
  }
}

function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
}

watch(() => route.params.id, loadNews)
onMounted(loadNews)
</script>