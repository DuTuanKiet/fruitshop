<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const containerRef = ref(null)
const progress = ref(0)

function onScroll() {
  if (!containerRef.value) return

  const rect = containerRef.value.getBoundingClientRect()
  const windowHeight = window.innerHeight

  const start = windowHeight * 0.25
  const end = windowHeight * 0.85

  const visible = Math.min(
    Math.max((windowHeight - rect.top - start) / (end - start), 0),
    1
  )

  progress.value = visible
}

onMounted(() => {
  window.addEventListener('scroll', onScroll)
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})

function goToPromotions() {
  router.push('/promotions')
}
</script>

<template>
  <section
    ref="containerRef"
    class="relative w-full overflow-hidden transition-all duration-1000 ease-out"
    :style="{ height: `${progress * 100}vh` }"
  >
    <!-- Background Image -->
    <div
      class="absolute inset-0 bg-cover bg-center transition-all duration-1000"
      :style="{
        backgroundImage: 'url(/src/assets/images/banner-break.jpg)',
        transform: `scale(${1.12 - progress * 0.12})`,
        filter: `blur(${8 - progress * 8}px) brightness(${0.65 + progress * 0.15})`,
        opacity: progress
      }"
    ></div>

    <!-- Dark Overlay -->
    <div
      class="absolute inset-0 bg-black transition-opacity duration-1000"
      :style="{ opacity: 0.35 * progress }"
    ></div>

    <!-- Content -->
    <div
      class="relative z-10 flex items-center justify-center h-full transition-all duration-1000"
      :style="{
        opacity: progress,
        transform: `translateY(${60 - progress * 60}px)`
      }"
    >
      <div class="max-w-3xl text-center text-white px-6">
        <h2 class="text-4xl md:text-5xl font-bold mb-4 drop-shadow-2xl tracking-tight">
          Ưu đãi đặc biệt hôm nay
        </h2>
        <p class="text-lg md:text-xl opacity-90 mb-8 leading-relaxed">
          Trái cây cao cấp, giá tốt nhất — chỉ dành riêng cho bạn.
        </p>

        <button
          @click="goToPromotions"
          class="group relative inline-flex items-center justify-center px-10 py-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
        >
          <span class="relative z-10">Xem ưu đãi</span>
          <span
            class="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 blur-xl transition"
          ></span>
        </button>
      </div>
    </div>
  </section>
</template>
