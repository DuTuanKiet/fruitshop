<template>
  <div class="bg-white rounded-2xl shadow p-6 overflow-x-auto">
    <table class="w-full text-sm">
      <thead>
        <tr class="border-b text-gray-500">
          <th class="py-2 text-left">Hình ảnh</th>
          <th class="py-2 text-left">Tiêu đề</th>
          <th class="py-2 text-left">Mô tả ngắn</th>
          <th class="py-2 text-left">Ngày đăng</th>
          <th class="py-2 text-left">Nổi bật</th>
          <th class="py-2 text-left">Trạng thái</th>
          <th class="py-2 text-right">Hành động</th>
        </tr>
      </thead>

      <tbody>
        <!-- Loading -->
        <tr v-if="loading">
          <td colspan="7" class="py-6 text-center text-gray-500">
            Đang tải...
          </td>
        </tr>

        <!-- Data -->
        <tr
          v-for="promo in promotions"
          :key="promo._id || promo.id"
          class="border-b last:border-b-0 hover:bg-gray-50 transition"
        >
          <!-- Image -->
          <td class="py-2">
            <img
              v-if="promo.image"
              :src="getImageUrl(promo.image)"
              class="w-16 h-16 object-cover rounded-lg border"
            />
            <div
              v-else
              class="w-16 h-16 flex items-center justify-center bg-gray-100 text-gray-400 rounded-lg"
            >
              —
            </div>
          </td>

          <!-- Title -->
          <td class="py-2 font-semibold">
            {{ promo.title || '—' }}
          </td>

          <!-- Excerpt -->
          <td class="py-2 max-w-xs truncate text-gray-600">
            {{ promo.excerpt || '—' }}
          </td>

          <!-- Date -->
          <td class="py-2">
            {{ formatDate(promo.publishedAt) }}
          </td>

          <!-- Featured -->
          <td class="py-2">
            <span
              class="px-2 py-1 rounded-full text-xs font-medium"
              :class="promo.isFeatured
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-gray-100 text-gray-700'"
            >
              {{ promo.isFeatured ? 'Nổi bật' : 'Thường' }}
            </span>
          </td>

          <!-- Status -->
          <td class="py-2">
            <span
              class="px-2 py-1 rounded-full text-xs font-medium"
              :class="statusClass(promo.status)"
            >
              {{ statusLabel(promo.status) }}
            </span>
          </td>

          <!-- Actions -->
          <td class="py-2 text-right space-x-2">
            <button
              class="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200"
              @click="$emit('edit', promo._id || promo.id)"
            >
              Sửa
            </button>

            <button
              class="px-3 py-1 rounded-lg bg-red-100 text-red-700 hover:bg-red-200"
              @click="$emit('delete', promo._id || promo.id)"
            >
              Xóa
            </button>
          </td>
        </tr>

        <!-- Empty -->
        <tr v-if="!loading && promotions.length === 0">
          <td colspan="7" class="py-6 text-center text-gray-500">
            Không có khuyến mãi nào
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  promotions: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})

defineEmits(['edit', 'delete', 'toggleStatus'])

/* ================= UTIL ================= */

const getImageUrl = (path) => {
  if (!path) return ''
  if (path.startsWith('http')) return path
  return `http://localhost:5000${path}`
}

const formatDate = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('vi-VN')
}

/* ================= STATUS ================= */

const statusLabel = (status) => {
  const map = {
    active: 'Đang hoạt động',
    expired: 'Hết hạn',
    upcoming: 'Sắp diễn ra',
    draft: 'Bản nháp',
    published: 'Đã xuất bản'
  }
  return map[status] || 'Không xác định'
}

const statusClass = (status) => {
  if (status === 'active' || status === 'published')
    return 'bg-emerald-100 text-emerald-700'

  if (status === 'expired')
    return 'bg-red-100 text-red-700'

  if (status === 'upcoming' || status === 'draft')
    return 'bg-yellow-100 text-yellow-700'

  return 'bg-gray-100 text-gray-700'
}
</script>
