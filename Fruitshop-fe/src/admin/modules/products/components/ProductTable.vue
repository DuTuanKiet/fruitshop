<template>
  <div class="bg-white rounded-2xl shadow p-4 sm:p-6">
    <!-- DESKTOP TABLE -->
    <div class="hidden sm:block overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b text-gray-500">
            <th class="py-2 text-left w-[64px]">Ảnh</th>
            <th class="py-2 text-left">Tên</th>
            <th class="py-2 text-left">Giá</th>
            <th class="py-2 text-left">Tồn kho</th>
            <th class="py-2 text-left">Ngày tạo</th>
            <th class="py-2 text-left">Trạng thái</th>
            <th class="py-2 text-right w-[140px]">Hành động</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="product in products"
            :key="product.id || product._id"
            class="border-b last:border-b-0 hover:bg-gray-50 transition"
          >
            <!-- Ảnh -->
            <td class="py-2">
              <div
                class="w-12 h-12 rounded-lg bg-gray-200 overflow-hidden flex items-center justify-center"
              >
                <img
                  :src="resolveImage(product)"
                  class="w-full h-full object-cover opacity-0 transition-opacity duration-300"
                  alt="Ảnh sản phẩm"
                  loading="lazy"
                  decoding="async"
                  @load="onImgLoad"
                />
              </div>
            </td>

            <!-- Tên -->
            <td class="py-2 font-medium text-gray-800">
              {{ product.name }}
            </td>

            <!-- Giá -->
            <td class="py-2 text-gray-700">
              {{ formatPrice(product.price) }}
            </td>

            <!-- Tồn kho -->
            <td class="py-2 text-gray-700">
              {{ product.stock }}
            </td>

            <!-- Ngày tạo -->
            <td class="py-2 text-gray-600">
              {{ formatDate(product.createdAt) }}
            </td>

            <!-- Trạng thái -->
            <td class="py-2">
              <span
                class="px-3 py-1 rounded-full text-xs font-semibold"
                :class="product.isActive !== false
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-red-100 text-red-700'"
              >
                {{ product.isActive !== false ? 'Đang bán' : 'Ngừng bán' }}
              </span>
            </td>

            <!-- Hành động -->
            <td class="py-2 text-right space-x-2">
              <button
                class="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200"
                @click="$emit('edit', product)"
              >
                Sửa
              </button>
              <button
                class="px-3 py-1 rounded-lg bg-red-100 text-red-700 hover:bg-red-200"
                @click="$emit('delete', product)"
              >
                Xóa
              </button>
            </td>
          </tr>

          <tr v-if="!products?.length">
            <td colspan="7" class="py-6 text-center text-gray-400">
              Chưa có sản phẩm nào
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- MOBILE CARD LIST -->
    <div class="sm:hidden space-y-4">
      <div
        v-for="product in products"
        :key="product.id || product._id"
        class="border rounded-xl p-4 flex gap-3 items-start shadow-sm"
      >
        <div
          class="w-16 h-16 rounded-lg bg-gray-200 overflow-hidden flex items-center justify-center flex-shrink-0"
        >
          <img
            :src="resolveImage(product)"
            class="w-full h-full object-cover opacity-0 transition-opacity duration-300"
            alt="Ảnh sản phẩm"
            loading="lazy"
            decoding="async"
            @load="onImgLoad"
          />
        </div>

        <div class="flex-1 space-y-1 min-w-0">
          <div class="font-semibold text-gray-800 text-sm truncate">
            {{ product.name }}
          </div>

          <div class="text-sm text-gray-700">
            Giá: <span class="font-medium">{{ formatPrice(product.price) }}</span>
          </div>

          <div class="text-sm text-gray-700">
            Tồn kho: {{ product.stock }}
          </div>

          <div class="text-xs text-gray-500">
            Ngày tạo: {{ formatDate(product.createdAt) }}
          </div>

          <div>
            <span
              class="px-2 py-0.5 rounded-full text-xs font-semibold"
              :class="product.isActive !== false
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-red-100 text-red-700'"
            >
              {{ product.isActive !== false ? 'Đang bán' : 'Ngừng bán' }}
            </span>
          </div>

          <div class="flex gap-2 pt-2">
            <button
              class="flex-1 px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 text-sm"
              @click="$emit('edit', product)"
            >
              Sửa
            </button>
            <button
              class="flex-1 px-3 py-1.5 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 text-sm"
              @click="$emit('delete', product)"
            >
              Xóa
            </button>
          </div>
        </div>
      </div>

      <div v-if="!products?.length" class="py-6 text-center text-gray-400">
        Chưa có sản phẩm nào
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  products: {
    type: Array,
    default: () => []
  }
})

const API_BASE_URL = 'http://localhost:5000'
const FALLBACK_IMG = '/placeholder.png'

function resolveImage(product) {
  if (!product) return FALLBACK_IMG

  const candidates = [
    product.image,
    product.thumbnail,
    product.avatar,
    product.cover,
    product.images,
    product.photos
  ]

  let img = candidates.find(v => v)

  if (Array.isArray(img)) img = img[0]
  if (img && typeof img === 'object') img = img.url || img.path || img.src

  if (!img) return FALLBACK_IMG
  if (img.startsWith('data:image')) return img
  if (img.startsWith('http')) return img
  if (img.startsWith('/')) return API_BASE_URL + img
  return API_BASE_URL + '/uploads/' + img
}

function onImgLoad(e) {
  e.target.classList.remove('opacity-0')
  e.target.classList.add('opacity-100')
}

function formatPrice(v) {
  return v != null ? Number(v).toLocaleString('vi-VN') + '₫' : '--'
}

function formatDate(dateStr) {
  if (!dateStr) return '--'
  const d = new Date(dateStr)
  return d.toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}
</script>
