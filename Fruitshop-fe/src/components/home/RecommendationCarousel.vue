<script setup>

import { ref, onMounted, computed, onBeforeUnmount, watch } from "vue"
import { useRouter, useRoute } from "vue-router"
import recommendationService from "@/services/recommendation.service"
import behaviorService from "@/services/behavior.service"

import noImage from "@/assets/images/no-image.png"

/* ================= SETUP ================= */

const router = useRouter()
const route = useRoute()

const query = ref(route.query.query || "")

const recommendations = ref([])
const searchResults = ref([])

const currentGroup = ref(0)

let timer = null

const FALLBACK_IMG = noImage

const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_URL ||
  "http://localhost:5000"

/* ================= IMAGE ================= */

function resolveImage(img) {
  if (!img) return FALLBACK_IMG
  if (img.startsWith("http")) return img
  if (img.startsWith("/")) return IMAGE_BASE_URL + img
  return IMAGE_BASE_URL + "/" + img
}

/* ================= FORMAT ================= */

function formatPrice(value) {
  return typeof value === "number"
    ? value.toLocaleString("vi-VN") + "₫"
    : "0₫"
}

/* ================= NORMALIZE ================= */

function mapProduct(p) {
  return {
    _id: p._id,
    name: p.name,
    price: Number(
      p.discountPrice ||
      p.originalPrice ||
      p.price
    ) || 0,
    oldPrice: p.discountPrice
      ? Number(p.originalPrice || p.price)
      : null,
    score: p.score || 0,
    category: p.category,
    image: resolveImage(
      p.image || p.images?.[0]
    ),
    isRecommended: true
  }
}

/* ================= GROUP ================= */

const groupedProducts = computed(() => {
  const groups = []
  for (let i = 0; i < recommendations.value.length; i += 3) {
    groups.push(
      recommendations.value.slice(i, i + 3)
    )
  }
  return groups
})

// /* ================= SHUFFLE ================= */

// function shuffle(arr) {
//   return [...arr].sort(() => Math.random() - 0.5)
// }

/* ================= LOAD ================= */

async function loadRecommendations() {
  try {
    const userId = localStorage.getItem("userId")

    console.log("===== [HOME RECOMMEND] =====")
    console.log("query:", query.value)
    console.log("userId:", userId)

    const res =
      await recommendationService.getRecommendations({
        userId,
        query: query.value,
        limit: 12
      })

    const data = res?.data || res || {}

    const searchData = data.search || []
    const recommendData = data.recommend || []

    console.log("👉 SEARCH RAW:", searchData.length)
    console.log("👉 RECOMMEND RAW:", recommendData.length)

    const normalizedSearch = searchData.map(mapProduct)

    // ❌ KHÔNG shuffle
    // ❌ KHÔNG slice
    const normalizedRecommend = recommendData.map(mapProduct)

    /* ================= ASSIGN ================= */

    if (query.value) {
      console.log("MODE: SEARCH")
      searchResults.value = normalizedSearch
    } else {
      searchResults.value = []
    }

    // ✅ GIỮ NGUYÊN THỨ TỰ BACKEND
    recommendations.value = normalizedRecommend

    console.log("FINAL SEARCH:", searchResults.value.length)
    console.log("FINAL RECOMMEND:", recommendations.value.length)

    console.log("===== DEBUG ORDER =====")
    recommendations.value.forEach((p, i) => {
      console.log(`${i + 1}. ${p.name} | score: ${p.score}`)
    })

    currentGroup.value = 0

    /* ================= TRACK ================= */

    if (userId && recommendations.value.length) {
      await behaviorService.track({
        userId,
        action: "recommend_view"
      })
      console.log("TRACK SENT: recommend_view")
    }

    console.log("===== END HOME RECOMMEND =====")

  } catch (err) {
    console.error("RECOMMEND ERROR:", err)

    recommendations.value = []
    searchResults.value = []
  }
}

/* ================= SLIDER ================= */

function nextGroup() {
  if (!groupedProducts.value.length) return
  currentGroup.value =
    (currentGroup.value + 1) %
    groupedProducts.value.length
}

function prevGroup() {
  if (!groupedProducts.value.length) return
  currentGroup.value =
    (currentGroup.value - 1 +
      groupedProducts.value.length) %
    groupedProducts.value.length
}

/* ================= ACTION ================= */

async function goDetail(id) {
  if (!id) return

  const userId = localStorage.getItem("userId")

  if (userId) {
    try {
      await behaviorService.track({
        userId,
        productId: id,
        action: "recommend_click"
      })
    } catch (err) {
      console.warn("track click error", err)
    }
  }

  router.push(`/products/${id}`)
}

async function buyNow(id) {
  const userId = localStorage.getItem("userId")

  if (userId) {
    try {
      await behaviorService.track({
        userId,
        productId: id,
        action: "add_to_cart"
      })
    } catch (err) {
      console.warn("track buy error", err)
    }
  }

  router.push(`/products/${id}`)
}

/* ================= WATCH ================= */

watch(
  () => route.query.query,
  (newQuery) => {
    query.value = newQuery || ""
    loadRecommendations()
  }
)

/* ================= LIFECYCLE ================= */

onMounted(() => {
  loadRecommendations()
  timer = setInterval(nextGroup, 5500)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

</script>

<template>
  <section class="py-20 bg-gradient-to-br from-green-50 via-white to-emerald-50">

    <div class="max-w-7xl mx-auto px-6">

      <!-- ================= SEARCH RESULT ================= -->

      <div v-if="query" class="mb-16">

        <h2 class="text-3xl font-bold mb-8 text-gray-900">
          Kết quả tìm kiếm cho "{{ query }}"
        </h2>

        <div class="grid md:grid-cols-4 gap-8">

          <div
            v-for="p in searchResults"
            :key="p._id"
            class="bg-white rounded-2xl shadow hover:shadow-xl transition cursor-pointer"
            @click="goDetail(p._id)"
          >

            <img
              :src="p.image"
              class="w-full h-52 object-cover rounded-t-2xl"
              @error="$event.target.src = FALLBACK_IMG"
            />

            <div class="p-4">

              <h3 class="font-semibold line-clamp-2">
                {{ p.name }}
              </h3>

              <div class="mt-3 flex items-center gap-2">

                <span class="text-lg font-bold text-green-600">
                  {{ formatPrice(p.price) }}
                </span>

                <span
                  v-if="p.oldPrice"
                  class="text-sm line-through text-gray-400"
                >
                  {{ formatPrice(p.oldPrice) }}
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>


      <!-- ================= RECOMMENDATIONS ================= -->

      <div>

        <h2 class="text-4xl font-extrabold text-center mb-12 text-gray-900">
          Gợi ý dành riêng cho bạn
        </h2>

        <div class="relative flex items-center justify-center gap-6">

          <!-- Prev -->

          <button
            @click="prevGroup"
            class="hidden md:flex w-12 h-12 rounded-full bg-white border shadow items-center justify-center"
          >
            ❮
          </button>

          <!-- SLIDER -->

          <div class="w-full max-w-5xl overflow-hidden">

            <div
              class="flex transition-transform duration-700 ease-in-out"
              :style="{ transform: `translateX(-${currentGroup * 100}%)` }"
            >

              <div
                v-for="(group, index) in groupedProducts"
                :key="index"
                class="min-w-full flex justify-center gap-8"
              >

                <div
                  v-for="p in group"
                  :key="p._id"
                  class="group w-[300px] bg-white rounded-3xl shadow hover:shadow-2xl transition cursor-pointer"
                  @click="goDetail(p._id)"
                >

                  <div class="h-52 overflow-hidden rounded-t-3xl">

                    <img
                      :src="p.image"
                      class="w-full h-full object-cover group-hover:scale-110 transition"
                      @error="$event.target.src = FALLBACK_IMG"
                    />

                  </div>

                  <div class="p-6">

                    <h3 class="font-semibold line-clamp-2">
                      {{ p.name }}
                    </h3>

                    <div class="flex items-center gap-2 my-3">

                      <span class="text-xl font-bold text-green-600">
                        {{ formatPrice(p.price) }}
                      </span>

                      <span
                        v-if="p.oldPrice"
                        class="text-sm line-through text-gray-400"
                      >
                        {{ formatPrice(p.oldPrice) }}
                      </span>

                    </div>

                    <button
                      @click.stop="buyNow(p._id)"
                      class="w-full py-2 rounded-lg bg-green-500 text-black font-semibold hover:bg-green-600"
                    >
                      Mua ngay
                    </button>

                  </div>

                </div>

              </div>

            </div>

          </div>

          <!-- Next -->

          <button
            @click="nextGroup"
            class="hidden md:flex w-12 h-12 rounded-full bg-white border shadow items-center justify-center"
          >
            ❯
          </button>

        </div>

      </div>

    </div>

  </section>
</template>