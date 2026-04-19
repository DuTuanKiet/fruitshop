<template>
  <div class="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
    
    <h3 class="text-lg font-semibold text-gray-800 mb-4">
      Nhật ký hành vi người dùng
    </h3>

    <table class="w-full text-sm">
      <thead>
        <tr class="border-b text-gray-500">
          <th class="py-3 text-left">Người dùng</th>
          <th class="py-3 text-left">Hành động</th>
          <th class="py-3 text-left">Sản phẩm</th>
          <th class="py-3 text-left">Thời gian</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="b in paginatedBehaviors"
          :key="b._id"
          class="border-b last:border-b-0 hover:bg-gray-50 transition"
        >
          <td class="py-3 font-medium text-gray-800">
            {{ b.user?.name || 'N/A' }}
          </td>

          <td class="py-3 text-gray-700">
            {{ mapAction(b.action) }}
          </td>

          <td class="py-3 text-gray-700">
            {{ b.product?.name || 'N/A' }}
          </td>

          <td class="py-3 text-gray-500">
            {{ formatDate(b.createdAt) }}
          </td>
        </tr>
      </tbody>
    </table>

    <!-- PAGINATION -->
    <Pagination
      v-if="totalPages > 1"
      :currentPage="currentPage"
      :totalPages="totalPages"
      @update:page="currentPage = $event"
    />

  </div>
</template>

<script setup>
import { ref, computed } from "vue"
import Pagination from "@/components/pagination/FancyPagination.vue"

const props = defineProps({
  behaviors: {
    type: Array,
    default: () => []
  }
})

/* ================= PAGINATION ================= */

const currentPage = ref(1)
const perPage = 8

const totalPages = computed(() =>
  Math.ceil(props.behaviors.length / perPage)
)

const paginatedBehaviors = computed(() => {

  const start = (currentPage.value - 1) * perPage
  const end = start + perPage

  return props.behaviors.slice(start, end)

})

/* ================= UTIL ================= */

function formatDate(date) {
  return new Date(date).toLocaleString("vi-VN")
}

function mapAction(action) {

  const map = {
    view: "Xem sản phẩm",
    add_to_cart: "Thêm vào giỏ",
    purchase: "Mua hàng",
    click: "Click",
    search: "Tìm kiếm"
  }

  return map[action] || action
}
</script>