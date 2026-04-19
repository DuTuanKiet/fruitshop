<template> 
  <MainLayout>

    <!-- Banner -->
    <ProductBanner />

    <!-- CTA GIFT -->
    <div class="max-w-7xl mx-auto px-6 mt-10">
      <div
        @click="goToGift"
        class="relative group cursor-pointer overflow-hidden
               rounded-2xl border border-gray-200
               bg-white px-6 py-6
               shadow-sm hover:shadow-xl
               transition-all duration-500"
      >
        <div class="relative flex items-center justify-between">
          <div>
            <h2 class="text-xl font-semibold text-gray-900">
              Tự thiết kế giỏ quà
            </h2>
            <p class="text-sm text-gray-500 mt-1">
              Mỗi giỏ quà là một thông điệp – hãy tạo nên điều thật đặc biệt.
            </p>
          </div>

          <div class="flex items-center gap-4">
            <div class="px-5 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-medium">
              Thiết kế ngay
            </div>
            <div class="w-10 h-10 flex items-center justify-center border rounded-full">
              →
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MAIN -->
    <div class="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row gap-12">

      <ProductFilter @filter="handleFilter" />

      <div class="flex-1">

        <!-- Loading -->
        <div v-if="loading" class="py-32 text-center text-gray-500 text-lg">
          Đang tải sản phẩm...
        </div>

        <!-- Error UI đẹp (KHÔNG còn text đỏ thô) -->
        <div v-else-if="error" class="py-32 text-center">
          <p class="text-red-500 text-lg mb-4">{{ error }}</p>
          <button
            @click="loadProducts"
            class="px-5 py-2 bg-black text-white rounded-lg hover:opacity-90"
          >
            Thử lại
          </button>
        </div>

        <!-- Products -->
        <div v-else>
          <ProductGrid :products="paginatedProducts" />

          <FancyPagination
            v-if="totalPages > 1"
            :currentPage="currentPage"
            :totalPages="totalPages"
            @update:page="changePage"
          />
        </div>

      </div>

    </div>

  </MainLayout>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import { useRouter } from "vue-router"
import { toast } from "vue-sonner"

import MainLayout from "../layouts/MainLayout.vue"
import ProductBanner from "../components/product/ProductBanner.vue"
import ProductFilter from "../components/product/ProductFilter.vue"
import ProductGrid from "../components/product/ProductGrid.vue"
import FancyPagination from "../components/pagination/FancyPagination.vue"

import productService from "../services/product.service"
import recommendationService from "../services/recommendation.service"

const router = useRouter()

/* ================= STATE ================= */
const allProducts = ref([])
const products = ref([])
const recommendedProducts = ref([])
const loading = ref(false)
const error = ref(null)

const currentPage = ref(1)
const limit = 12
const activeCategory = ref(null)

function goToGift() {
  router.push({ name: "GiftBox" })
}

/* ================= UTILS ================= */
function normalizeList(raw) {
  const list =
    raw?.products ||
    raw?.data?.products ||
    raw?.data?.data?.products ||
    raw?.data ||
    raw
  if (!Array.isArray(list)) return []
  return list.map(p => ({ ...p, _id: p._id || p.id })).filter(Boolean)
}

function shuffleArray(arr) {
  return arr.slice().sort(() => Math.random() - 0.5)
}
const shuffledTopRef = ref([])
/* ================= MERGE ================= */
const mergedProducts = computed(() => {

  // 🎯 CASE 1: FILTER CATEGORY
  if (activeCategory.value) {
    const filteredRec = recommendedProducts.value.filter(p => {
      const catId =
        typeof p.category === "object"
          ? String(p.category._id)
          : String(p.category)

      return catId === activeCategory.value
    })

    if (filteredRec.length) return filteredRec

    return products.value
  }

  // 🎯 CASE 2: NO RECOMMEND
  if (!recommendedProducts.value.length) {
    return products.value
  }

  // 🎯 CASE 3: MERGE (CHUẨN NHẤT)
  const recIds = new Set(
    recommendedProducts.value.map(p => String(p._id))
  )

  const remaining = products.value.filter(
    p => !recIds.has(String(p._id))
  )

  return [
    ...recommendedProducts.value,
    ...remaining.slice(0, 20)
  ]
})
// const mergedProducts = computed(() => {
//   // Nếu đang filter category → không dùng recommend
//   // 
//   if (activeCategory.value) {
//   const filteredRec = recommendedProducts.value.filter(p => {
//     const catId =
//       typeof p.category === "object"
//         ? String(p.category._id)
//         : String(p.category)

//     return catId === activeCategory.value
//   })

//   if (filteredRec.length) return filteredRec

//   return products.value
// }

//   // Nếu chưa có recommendation → fallback
//   if (!recommendedProducts.value.length) {
//     return products.value
//   }

//   return recommendedProducts.value
//   // 1. Chuẩn hóa + sort theo score
//   // let rec = recommendedProducts.value
//   //   .map(p => ({
//   //     ...p,
//   //     _id: String(p._id),
//   //     score: p.score || 0
//   //   }))
//   //   .sort((a, b) => b.score - a.score)

//   // // 2. RANDOM NHẸ (chỉ trong top 8)
//   // const TOP_K = 8

//   // const top = rec.slice(0, TOP_K)
//   // const rest = rec.slice(TOP_K)

//   // const shuffledTop = top.sort(() => Math.random() - 0.5)

//   // const finalRec = [...shuffledTop, ...rest]

//   // // 3. KHÔNG append toàn bộ remaining (tránh phá ranking)
//   // return finalRec
// })

/* ================= PAGINATION ================= */
const totalPages = computed(() =>
  Math.ceil(mergedProducts.value.length / limit)
)

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * limit
  return mergedProducts.value.slice(start, start + limit)
})

/* ================= LOAD ================= */
async function loadProducts() {
  loading.value = true
  error.value = null

  try {
    const res = await productService.getAllProducts()
    const data = res?.data?.data || res?.data || res
    const list = Array.isArray(data) ? data : data.products || []

    allProducts.value = list
    products.value = list

    toast.success("Tải sản phẩm thành công")

  } catch (err) {
    console.error(err)
    error.value = "Không thể tải sản phẩm"
    toast.error("Lỗi tải sản phẩm ❌")
  } finally {
    loading.value = false
  }
}

/* ================= RECOMMEND ================= */
async function loadRecommendations() {
  try {
    const userId = localStorage.getItem("userId")
    let recs = []

    if (userId) {
      const res = await recommendationService.getRecommendations({ userId })
      recs = normalizeList(res)
    }

    if (!recs.length)
      recs = shuffleArray(allProducts.value).slice(0, 20)

    // ✅ SORT TRƯỚC
    recs = recs.map(p => ({
      ...p,
      score: p.score || 0
    })).sort((a, b) => b.score - a.score)

    // ✅ RANDOM CHỈ 1 LẦN
    const TOP_K = 8
    const top = recs.slice(0, TOP_K)
    const rest = recs.slice(TOP_K)

    shuffledTopRef.value = top.sort(() => Math.random() - 0.5)

    recommendedProducts.value = [
      ...shuffledTopRef.value,
      ...rest
    ]

  } catch (err) {
    console.warn(err)
  }
}
// async function loadRecommendations() {
//   try {
//     const userId = localStorage.getItem("userId")
//     let recs = []

//     if (userId) {
//       const res = await recommendationService.getRecommendations({ userId })
//       recs = normalizeList(res)
//     }

//     if (!recs.length)
//       recs = shuffleArray(allProducts.value).slice(0, 20)

//     recommendedProducts.value = recs.map(p => ({
//       ...p,
//       score: p.score || 0
//     }))

//   } catch (err) {
//     console.warn(err)
//   }
// }

/* ================= FILTER ================= */
function handleFilter(filters) {
  currentPage.value = 1
  activeCategory.value = filters.category || null

  if (!filters.category) {
    products.value = [...allProducts.value]
    return
  }

  const categoryId = String(filters.category)

  products.value = allProducts.value.filter(p => {
    if (!p.category) return false
    if (typeof p.category === "object")
      return String(p.category._id) === categoryId
    return String(p.category) === categoryId
  })
}

/* ================= PAGE ================= */
function changePage(page) {
  if (page === currentPage.value) return
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: "smooth" })
}

/* ================= INIT ================= */
onMounted(async () => {
  await loadProducts()
  await loadRecommendations()
})
</script>