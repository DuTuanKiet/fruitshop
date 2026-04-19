<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

import banner1 from '@/assets/images/banner1.jpg';
import banner2 from '@/assets/images/banner2.jpg';
import banner3 from '@/assets/images/banner3.jpg';

const banners = [
  { img: banner1, title: 'FruitShop', subtitle: 'Trái cây tươi mỗi ngày – Sống xanh mỗi phút' },
  { img: banner2, title: 'Fresh & Organic', subtitle: 'Nguồn gốc rõ ràng – Chất lượng toàn cầu' },
  { img: banner3, title: 'Smart Living', subtitle: 'Ăn sạch – Sống khỏe – Tương lai bền vững' }
];

const current = ref(0);
let timer = null;

const next = () => {
  current.value = (current.value + 1) % banners.length;
};

const prev = () => {
  current.value = (current.value - 1 + banners.length) % banners.length;
};

const goTo = (i) => {
  current.value = i;
};

onMounted(() => {
  timer = setInterval(next, 4000);
});

onUnmounted(() => {
  clearInterval(timer);
});
</script>

<template>
  <section class="relative h-[460px] w-full overflow-hidden bg-black">

    <!-- Background layers -->
    <transition-group name="slide" tag="div">
      <div
        v-for="(b, index) in banners"
        :key="index"
        v-show="index === current"
        class="absolute inset-0"
      >
        <img
          :src="b.img"
          class="w-full h-full object-cover scale-110 blur-[2px] brightness-90 animate-zoom"
        />
      </div>
    </transition-group>

    <!-- Overlay gradient -->
    <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20"></div>

    <!-- Content -->
    <div class="relative z-10 h-full flex items-center">
      <div class="max-w-7xl mx-auto px-6">
        <transition name="text" mode="out-in">
          <div :key="current" class="max-w-xl text-white">
            <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-xl">
              {{ banners[current].title }}
            </h1>
            <p class="text-lg md:text-xl opacity-90 mb-8 leading-relaxed">
              {{ banners[current].subtitle }}
            </p>

            <div class="flex gap-4">
              <button class="px-6 py-3 rounded-full bg-green-500 hover:bg-green-600 transition shadow-lg font-semibold">
                Khám phá ngay
              </button>
              <button class="px-6 py-3 rounded-full border border-white/40 hover:bg-white/10 transition shadow-lg">
                Tìm hiểu thêm
              </button>
            </div>
          </div>
        </transition>
      </div>
    </div>

    <!-- Navigation arrows -->
    <button
      @click="prev"
      class="absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center text-white transition z-20"
    >
      ❮
    </button>
    <button
      @click="next"
      class="absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center text-white transition z-20"
    >
      ❯
    </button>

    <!-- Dots -->
    <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
      <button
        v-for="(b, i) in banners"
        :key="i"
        @click="goTo(i)"
        class="w-3 h-3 rounded-full transition-all duration-300"
        :class="i === current ? 'bg-green-400 scale-125 shadow-lg' : 'bg-white/40 hover:bg-white/70'"
      ></button>
    </div>

  </section>
</template>

<style scoped>
/* Slide animation */
.slide-enter-active {
  animation: slideIn 1s ease both;
}
.slide-leave-active {
  animation: slideOut 1s ease both;
}
@keyframes slideIn {
  from { opacity: 0; transform: scale(1.05) translateX(40px); }
  to { opacity: 1; transform: scale(1) translateX(0); }
}
@keyframes slideOut {
  from { opacity: 1; transform: scale(1) translateX(0); }
  to { opacity: 0; transform: scale(0.95) translateX(-40px); }
}

/* Text animation */
.text-enter-active {
  animation: textIn 0.8s ease both;
}
.text-leave-active {
  animation: textOut 0.4s ease both;
}
@keyframes textIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes textOut {
  from { opacity: 1; }
  to { opacity: 0; }
}

/* Subtle zoom effect */
@keyframes zoom {
  from { transform: scale(1.1); }
  to { transform: scale(1.2); }
}
.animate-zoom {
  animation: zoom 12s ease-in-out infinite alternate;
}
</style>
