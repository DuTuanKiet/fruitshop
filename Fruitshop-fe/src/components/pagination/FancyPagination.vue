<template>
  <div class="flex justify-center items-center gap-4 mt-14 select-none">

    <!-- Prev -->
    <button
      :disabled="currentPage === 1"
      @click="changePage(currentPage - 1)"
      class="w-10 h-10 rounded-full border text-lg font-semibold flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-emerald-50 disabled:opacity-40 disabled:cursor-not-allowed"
    >
      ‹
    </button>

    <!-- Pages -->
    <template v-for="page in pages" :key="page">

      <!-- Button page -->
      <button
        v-if="page !== '...'"
        @click="changePage(page)"
        :class="[
          'relative w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 overflow-hidden group',
          page === currentPage
            ? 'bg-gradient-to-r from-emerald-500 to-lime-500 text-black shadow-2xl scale-110'
            : 'bg-white border hover:-translate-y-1 hover:shadow-2xl'
        ]"
      >
        {{ page }}

        <!-- Sparkle -->
        <span class="sparkle sparkle-1"></span>
        <span class="sparkle sparkle-2"></span>
        <span class="sparkle sparkle-3"></span>
      </button>

      <!-- Ellipsis -->
      <span
        v-else
        class="px-2 text-gray-400 font-bold"
      >
        ...
      </span>

    </template>

    <!-- Next -->
    <button
      :disabled="currentPage === totalPages"
      @click="changePage(currentPage + 1)"
      class="w-10 h-10 rounded-full border text-lg font-semibold flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-emerald-50 disabled:opacity-40 disabled:cursor-not-allowed"
    >
      ›
    </button>

  </div>
</template>

<script setup>

import { computed } from "vue"

const props = defineProps({
  currentPage: {
    type: Number,
    required: true
  },
  totalPages: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(["update:page"])

/* ================= PAGE LOGIC ================= */

const pages = computed(() => {

  const total = props.totalPages
  const current = props.currentPage
  const result = []

  if (total <= 7) {

    for (let i = 1; i <= total; i++) {
      result.push(i)
    }

    return result
  }

  result.push(1)

  if (current > 4) {
    result.push("...")
  }

  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)

  for (let i = start; i <= end; i++) {
    result.push(i)
  }

  if (current < total - 3) {
    result.push("...")
  }

  result.push(total)

  return result

})

/* ================= CHANGE PAGE ================= */

function changePage(page) {

  if (page === props.currentPage) return

  emit("update:page", page)

}

</script>

<style scoped>

.sparkle {
  position: absolute;
  width: 6px;
  height: 6px;
  background: radial-gradient(circle, #6ee7b7 0%, #10b981 45%, transparent 75%);
  border-radius: 9999px;
  opacity: 0;
  animation: sparkle-float 1.4s ease-out infinite;
}

.group:hover .sparkle {
  opacity: 1;
}

.sparkle-1 {
  top: 15%;
  left: 20%;
  animation-delay: 0s;
}

.sparkle-2 {
  bottom: 20%;
  right: 25%;
  animation-delay: 0.3s;
}

.sparkle-3 {
  top: 50%;
  left: 65%;
  animation-delay: 0.6s;
}

@keyframes sparkle-float {

  0% {
    transform: translateY(0) scale(0.5);
    opacity: 0.6;
  }

  50% {
    transform: translateY(-10px) scale(1);
    opacity: 1;
  }

  100% {
    transform: translateY(-18px) scale(0.2);
    opacity: 0;
  }

}

</style>