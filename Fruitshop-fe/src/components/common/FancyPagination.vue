<template>
  <div v-if="totalPages > 1" class="flex items-center justify-center gap-2">
    
    <!-- Prev -->
    <button
      :disabled="currentPage === 1"
      @click="changePage(currentPage - 1)"
      class="px-3 py-1 rounded-lg border disabled:opacity-40"
    >
      ‹
    </button>

    <!-- Page numbers -->
    <button
      v-for="p in pages"
      :key="p"
      @click="changePage(p)"
      :class="[
        'px-3 py-1 rounded-lg border',
        p === currentPage
          ? 'bg-emerald-600 text-white border-emerald-600'
          : 'bg-white hover:bg-gray-100'
      ]"
    >
      {{ p }}
    </button>

    <!-- Next -->
    <button
      :disabled="currentPage === totalPages"
      @click="changePage(currentPage + 1)"
      class="px-3 py-1 rounded-lg border disabled:opacity-40"
    >
      ›
    </button>

  </div>
</template>

<script setup>
import { computed } from 'vue'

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

const emit = defineEmits(['update:page'])

const changePage = (page) => {
  if (page < 1 || page > props.totalPages) return
  emit('update:page', page)
}

/**
 * Logic hiển thị số trang:
 * - Nếu <= 5 trang → show hết
 * - Nếu > 5 → hiển thị quanh current
 */
const pages = computed(() => {
  const total = props.totalPages
  const current = props.currentPage

  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  let start = Math.max(current - 2, 1)
  let end = Math.min(start + 4, total)

  if (end - start < 4) {
    start = end - 4
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
})
</script>
