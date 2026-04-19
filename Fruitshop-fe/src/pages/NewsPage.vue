<template>
  <NewsLayout>
    <!-- ===== HERO ===== -->
    <NewsHero />

    <!-- ===== FEATURED SECTION (9 bài – tự chạy – mỗi lần 3 bài) ===== -->
    <FeaturedNewsSection :newsList="featuredNews" />

    <!-- ===== GRID TẤT CẢ TIN TỨC ===== -->
    <section class="max-w-7xl mx-auto px-6 py-24">
      <div class="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
            Tất cả tin tức
          </h2>
          <p class="mt-2 text-gray-600 max-w-xl">
            Cập nhật đầy đủ bài viết, xu hướng và kiến thức về trái cây.
          </p>
        </div>
      </div>

      <div class="mt-10 md:mt-14 lg:mt-16">
        <NewsGrid :newsList="paginatedNews" />
      </div>

      <div class="mt-16 flex justify-center">
        <FancyPagination
          :current-page="page"
          :total-pages="totalPages"
          @update:page="handlePageChange"
        />
      </div>
    </section>

    <NewsletterCTA />
  </NewsLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import newsService from '@/services/news.service'

import NewsLayout from '../layouts/NewsLayout.vue'
import NewsHero from '../components/news/NewsHero.vue'
import FeaturedNewsSection from '../components/news/FeaturedNews.vue'
import NewsGrid from '../components/news/NewsGrid.vue'
import NewsletterCTA from '../components/news/NewsletterCTA.vue'
import FancyPagination from '../components/pagination/FancyPagination.vue'

const allNews = ref([])
const page = ref(1)
const limit = 6
const totalPages = ref(1)

/* ================= LOAD ================= */
async function loadNews() {
  const res = await newsService.getAll({
    page: page.value,
    limit
  })

  allNews.value = res.news
  totalPages.value = res.totalPages
}

/* ================= COMPUTED ================= */
const featuredNews = computed(() =>
  allNews.value.slice(0, 9)
)

const paginatedNews = computed(() => allNews.value)

/* ================= EVENTS ================= */
function handlePageChange(newPage) {
  page.value = newPage
  loadNews()
}

onMounted(loadNews)
</script>
