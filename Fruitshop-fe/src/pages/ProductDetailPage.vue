<template>
  <MainLayout>
    <!-- Breadcrumb -->
    <section class="bg-white border-b">
      <div class="max-w-7xl mx-auto px-6 py-6 flex items-center gap-2 text-sm text-gray-500">
        <RouterLink to="/" class="hover:text-emerald-600">Trang chủ</RouterLink>
        <span>/</span>
        <RouterLink to="/products" class="hover:text-emerald-600">Sản phẩm</RouterLink>
        <span>/</span>
        <span v-if="product" class="text-gray-800 font-medium">
          {{ product.name }}
        </span>
      </div>
    </section>

    <!-- Loading -->
    <div v-if="loading" class="text-center py-20 text-gray-500">
      Đang tải sản phẩm...
    </div>

    <!-- Not found -->
    <div v-else-if="!product" class="text-center py-20 text-red-500">
      Không tìm thấy sản phẩm.
    </div>

    <!-- Main product -->
    <section
      v-else
      class="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12"
    >
      <ProductGallery :images="product.images || []" />
      <ProductInfo
        :product="product"
        :quantity="quantity"
        @increase="increaseQty"
        @decrease="decreaseQty"
        @add-to-cart="handleAddToCart"
        @buy-now="handleBuyNow"
      />
    </section>

    <!-- Tabs -->
    <section v-if="product" class="max-w-7xl mx-auto px-6 pb-12">
      <ProductTabs :product="product" />
    </section>

    <!-- Related / Recommendation -->
    <section v-if="relatedProducts.length" class="bg-gray-50 py-16">
      <div class="max-w-7xl mx-auto px-6">
        <h2 class="text-2xl font-bold text-gray-900 mb-8">
          Sản phẩm liên quan
        </h2>
        <RelatedProducts :products="relatedProducts" />
      </div>
    </section>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { toast } from 'vue-sonner'

import MainLayout from '@/layouts/MainLayout.vue'
import ProductGallery from '@/components/productdetail/ProductGallery.vue'
import ProductInfo from '@/components/productdetail/ProductInfo.vue'
import ProductTabs from '@/components/productdetail/ProductTabs.vue'
import RelatedProducts from '@/components/productdetail/RelatedProducts.vue'

import productService from '@/services/product.service'
import recommendationService from '@/services/recommendation.service'
import { cartService } from '@/services/cart.service'
import behaviorService from '@/services/behavior.service'

const route = useRoute()
const router = useRouter()

const product = ref(null)
const relatedProducts = ref([])
const loading = ref(true)
const quantity = ref(1)
const MAX_RELATED = 6

function normalizeProduct(raw) {
  const candidate = raw?.product || raw?.data?.product || raw?.data || raw?.data?.data || raw
  if (!candidate || typeof candidate !== 'object') return null
  const id = candidate._id || candidate.id
  if (!id) return null
  return { ...candidate, _id: id, id }
}

function normalizeProductList(raw) {
  const list = raw?.products || raw?.data?.products || raw?.data?.data?.products || raw?.data || raw?.data?.data || raw
  if (!Array.isArray(list)) return []
  return list.map(p => {
    const id = p?._id || p?.id
    return id ? { ...p, _id: id, id } : null
  }).filter(Boolean)
}

function shuffleArray(arr) {
  return arr.slice().sort(() => Math.random() - 0.5)
}

/* ================= LOAD PRODUCT ================= */
async function loadProduct() {
  loading.value = true
  product.value = null
  relatedProducts.value = []
  quantity.value = 1

  try {
    const id = route.params.id
    const userId = localStorage.getItem('userId')

    const res = await productService.getProductById(id, userId)
    const p = normalizeProduct(res)

    if (!p) {
      toast.error("Không tìm thấy sản phẩm")
      return
    }

    product.value = p

    // 🔥 UX xịn hơn
    toast.success("Tải sản phẩm thành công")

    /* TRACK VIEW */
    if (userId) {
      await behaviorService.track({
        userId,
        productId: p._id,
        action: 'view'
      })
    }

    /* ================= RECOMMEND ================= */
    let recommendations = []

    try {
      const recRes = await recommendationService.getRecommendations({
        userId: userId || null,
        query: p.name,
        limit: 6
      })

      recommendations = normalizeProductList(recRes.recommend)
    } catch (err) {
      console.warn(err)
    }

    if (!recommendations.length && p.category) {
      const catRes = await productService.getAllProducts({
        category: p.category?._id || p.category,
        limit: 8
      })

      const data = catRes?.data || catRes || {}
      let fallback = normalizeProductList(data.products || [])
      recommendations = shuffleArray(fallback)
    }

    recommendations = recommendations.slice(0, MAX_RELATED)

    relatedProducts.value = recommendations
      .filter(item => item._id !== p._id)
      .slice(0, MAX_RELATED)

    /* TRACK RECOMMEND */
    if (userId) {
      for (const item of relatedProducts.value) {
        try {
          await behaviorService.track({
            userId,
            productId: item._id,
            action: "recommend_view"
          })
        } catch {}
      }
    }

  } catch (err) {
    console.error(err)
    toast.error("Lỗi tải sản phẩm ")
  } finally {
    loading.value = false
  }
}

/* ================= QUANTITY ================= */
function increaseQty() {
  if (product.value?.stock && quantity.value < product.value.stock) {
    quantity.value++
  } else {
    toast.warning("Đã đạt số lượng tối đa")
  }
}

function decreaseQty() {
  if (quantity.value > 1) quantity.value--
}

/* ================= ADD TO CART ================= */
async function handleAddToCart() {
  if (!product.value?._id) return

  try {
    await cartService.addToCart(product.value._id, quantity.value)

    const userId = localStorage.getItem('userId')
    if (userId) {
      await behaviorService.track({
        userId,
        productId: product.value._id,
        action: 'add_to_cart'
      })
    }

    toast.success("Đã thêm vào giỏ ")

  } catch (err) {
    if (err.response?.status === 401) {
      toast.warning("Vui lòng đăng nhập")
      router.push('/login')
    } else {
      toast.error("Không thể thêm vào giỏ")
    }
  }
}

/* ================= BUY NOW ================= */
async function handleBuyNow() {
  if (!product.value?._id) return

  try {
    await cartService.addToCart(product.value._id, quantity.value)

    const userId = localStorage.getItem('userId')
    if (userId) {
      await behaviorService.track({
        userId,
        productId: product.value._id,
        action: 'add_to_cart'
      })
    }

    toast("Đang chuyển đến thanh toán...")

    router.push('/checkout')

  } catch (err) {
    if (err.response?.status === 401) {
      toast.warning("Vui lòng đăng nhập")
      router.push('/login')
    } else {
      toast.error("Không thể mua ngay")
    }
  }
}

watch(() => route.params.id, loadProduct)
onMounted(loadProduct)
</script>