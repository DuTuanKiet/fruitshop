<template>
  <div class="bg-white border border-gray-100 rounded-2xl shadow-sm p-6">

    <h3 class="font-semibold mb-10 text-lg">
      Trạng thái đơn hàng
    </h3>

    <div class="relative">

      <!-- PROGRESS LINE BACK -->
      <div class="absolute top-5 left-0 w-full h-[3px] bg-gray-200 rounded-full"></div>

      <!-- PROGRESS LINE ACTIVE -->
      <div
        class="absolute top-5 left-0 h-[3px] bg-green-500 rounded-full transition-all duration-700 ease-in-out"
        :style="{ width: progressWidth }"
      ></div>

      <!-- STEPS -->
      <div class="flex justify-between items-center relative">

        <div
          v-for="(step, i) in steps"
          :key="step.value"
          class="flex flex-col items-center flex-1 group"
        >

          <!-- DOT -->
          <div
            class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold z-10 transition-all duration-500"
            :class="getStepClass(i)"
          >
            ✓
          </div>

          <!-- LABEL -->
          <p
            class="text-xs mt-3 text-center transition-all duration-300"
            :class="i <= currentIndex
              ? 'text-gray-900 font-semibold'
              : 'text-gray-400'"
          >
            {{ step.label }}
          </p>

          <!-- DATE -->
          <p
            v-if="i <= currentIndex"
            class="text-[11px] text-gray-400 mt-1"
          >
            {{ date }}
          </p>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: String
})

const steps = [
  { value: 'pending', label: 'Đã đặt hàng' },
  { value: 'confirmed', label: 'Đã xác nhận' },
  { value: 'shipping', label: 'Đang giao' },
  { value: 'delivered', label: 'Đã giao' },
]

/* ================= INDEX ================= */

const currentIndex = computed(() => {
  const i = steps.findIndex(s => s.value === props.status)
  return i === -1 ? 0 : i
})

/* ================= PROGRESS WIDTH ================= */

const progressWidth = computed(() => {
  const percent = (currentIndex.value / (steps.length - 1)) * 100
  return percent + '%'
})

/* ================= STEP STYLE ================= */

function getStepClass(i) {
  if (i < currentIndex.value) {
    return `
      bg-green-500 text-white
      shadow-md
    `
  }

  if (i === currentIndex.value) {
    return `
      bg-green-500 text-white
      scale-110
      shadow-lg
      ring-4 ring-green-100
    `
  }

  return `
    bg-gray-200 text-gray-400
  `
}

/* ================= DATE ================= */

const date = new Date().toLocaleDateString('vi-VN')
</script>