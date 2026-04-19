<template>
  <MainLayout>
    <div class="relative overflow-hidden bg-gradient-to-b from-[#fafaf9] via-[#fdfcfb] to-[#f8f7f4]">

      <div class="relative max-w-5xl mx-auto px-6 pt-26 pb-5">

        <!-- HEADER -->
        <div class="text-center mb-20 space-y-6 animate-fadeUp">

          <div class="inline-block px-4 py-1.5 rounded-full bg-amber-100/60 text-amber-700 text-xs">
            PREMIUM GIFT EXPERIENCE
          </div>

          <h1 class="text-5xl font-semibold text-zinc-800">
            Tự thiết kế giỏ quà
          </h1>

          <p class="text-zinc-500">
            Cá nhân hóa giỏ quà theo phong cách riêng
          </p>

          <!-- 🆕 EDIT MODE UI -->
          <div v-if="isEditMode" class="text-sm text-orange-500 font-medium">
            🛠 Đang chỉnh sửa giỏ quà
          </div>

        </div>

        <!-- CONTENT -->
        <div class="relative bg-white/40 backdrop-blur-2xl rounded-[32px] p-10">

          <GiftBoxBuilder
            :allProducts="allProducts"
            :editData="editData"
            :key="giftBoxId || 'new'"
            @submit="handleSubmit"
          />

        </div>

      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRoute } from "vue-router"

import MainLayout from "../layouts/MainLayout.vue"
import GiftBoxBuilder from "../components/productgift/GiftBoxBuilder.vue"

import productService from "../services/product.service"
import giftboxService from "../services/giftbox.service"

const route = useRoute()

const isEditMode = route.query.mode === "edit"
const giftBoxId = route.query.id

const allProducts = ref([])
const editData = ref(null)

onMounted(async () => {
  try {
    /* ================= PRODUCTS ================= */
    const res = await productService.getAllProducts()
    const data = res?.data?.data || res?.data || []

    allProducts.value = Array.isArray(data)
      ? data
      : data.products || []

    /* ================= EDIT MODE ================= */
    if (isEditMode && giftBoxId && route.query.data) {
      const raw = JSON.parse(decodeURIComponent(route.query.data))

      console.log("🎯 RAW EDIT DATA:", raw)

      editData.value = {
        id: raw.id,
        boxId: raw.box?._id || raw.boxId || raw.box,
        items: (raw.items || []).map(i => ({
          productId: i.productId || i.product?._id || i._id,
          quantity: i.quantity || 1
        }))
      }

      console.log("✅ NORMALIZED EDIT DATA:", editData.value)
    }

  } catch (err) {
    console.error("Load data failed:", err)
    allProducts.value = []
  }
})

async function handleSubmit(data) {
  try {
    if (isEditMode && giftBoxId) {
      await giftboxService.updateGiftBox(giftBoxId, data)
      alert("Cập nhật giỏ quà thành công")
    } else {
      const result = await giftboxService.build(data)
      alert(`Tổng tiền: ${result.pricing.total.toLocaleString()}đ`)
    }
  } catch (err) {
    alert(err.response?.data?.message || "Build thất bại")
  }
}
</script>

<style scoped>
/* FLOAT nhẹ cực chậm */
@keyframes floatSlow {
  0%,100% { transform: translateY(0px) }
  50% { transform: translateY(-25px) }
}
.animate-floatSlow {
  animation: floatSlow 12s ease-in-out infinite;
}

/* FADE UP MƯỢT */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(25px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fadeUp {
  animation: fadeUp 1s ease forwards;
}
</style>