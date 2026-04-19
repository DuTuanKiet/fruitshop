<template>
  <MainLayout>

    <div class="pt-24 min-h-screen bg-gray-50">

      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-10">

        <!-- ================= TITLE ================= -->

        <div class="mb-8">
          <h2 class="text-2xl sm:text-3xl font-semibold text-gray-800">
            {{ route.query.query
              ? `Kết quả tìm kiếm: "${route.query.query}"`
              : "Sản phẩm gợi ý cho bạn"
            }}
          </h2>

          <p class="text-gray-500 text-sm mt-2">
            Các sản phẩm được đề xuất dựa trên hành vi của bạn
          </p>
        </div>

        <!-- ================= SEARCH RESULTS ================= -->

        <div v-if="route.query.query && searchProducts.length">
          <ProductGrid :products="searchProducts" />
        </div>

        <!-- ================= EMPTY SEARCH ================= -->

        <div
          v-if="route.query.query && !searchProducts.length && !loading"
          class="text-center py-16 text-gray-500"
        >
          Không tìm thấy sản phẩm phù hợp.
        </div>

        <!-- ================= RECOMMEND ================= -->

        <div v-if="recommendProducts.length" class="mt-14">
          <h3 class="text-xl font-semibold text-gray-800 mb-6">
            Có thể bạn cũng thích
          </h3>

          <ProductGrid :products="recommendProducts" />
        </div>

        <!-- ================= LOADING ================= -->

        <div v-if="loading" class="text-center py-20 text-gray-400">
          Đang tải sản phẩm...
        </div>

        <!-- ================= GLOBAL EMPTY ================= -->

        <div
          v-if="!loading && !searchProducts.length && !recommendProducts.length"
          class="text-center py-20 text-gray-500"
        >
          Không có sản phẩm gợi ý.
        </div>

      </div>

    </div>

  </MainLayout>
</template>

<script setup>
import { ref, onMounted, watch } from "vue"
import { useRoute } from "vue-router"

import MainLayout from "../layouts/MainLayout.vue"
import ProductGrid from "../components/product/ProductGrid.vue"

import recommendationService from "../services/recommendation.service"

const route = useRoute()

/* ================= STATE ================= */

const searchProducts = ref([])
const recommendProducts = ref([])
const loading = ref(false)

/* ================= HELPER ================= */

// ✅ normalize tiếng Việt
function normalize(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

// random chuẩn
function shuffle(array) {
  return [...array]
    .map(item => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item)
}

/* ================= LOAD ================= */

async function load() {
  try {
    loading.value = true

    const userId = localStorage.getItem("userId") || null
    const query = route.query.query || ""

    const res = await recommendationService.getRecommendations({
      userId,
      query,
      limit: 4
    })

    const data = res?.data || res || {}

    const searchData = data.search || []
    const recommendData = data.recommend || []

    console.log("🔥 SEARCH:", searchData)
    console.log("🔥 RECOMMEND:", recommendData)

    if (query) {
      if (query) {
        searchProducts.value = searchData
        recommendProducts.value = recommendData
      } else {
        searchProducts.value = []
        recommendProducts.value = recommendData
      }

    } else {
      searchProducts.value = []
    }

  } catch (err) {
    console.error("LOAD ERROR:", err)
    searchProducts.value = []
    recommendProducts.value = []
  } finally {
    loading.value = false
  }
}

/* ================= LIFECYCLE ================= */

onMounted(load)

watch(() => route.query.query, () => {
  load()
})
</script>