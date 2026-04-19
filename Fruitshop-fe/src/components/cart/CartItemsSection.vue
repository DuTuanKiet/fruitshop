<template>
  <section
    class="max-w-7xl mx-auto px-6 py-12
           grid grid-cols-1 lg:grid-cols-3 gap-10"
  >
    <div class="lg:col-span-2 space-y-6">

      <transition-group name="fade-slide">
        <div
          v-for="item in items"
          
          :key="item._id || item.productId || item.id"
          class="p-5 bg-white rounded-2xl shadow-sm transition relative"
          :class="{ 'opacity-50 pointer-events-none': loadingItem === (item.productId || item.id) }"
        >
        {{ console.log("ITEM:", item) }}

          <!-- SPINNER -->
          <div 
            v-if="loadingItem === (item.productId || item.id)"
            class="absolute inset-0 flex items-center justify-center bg-white/60 rounded-2xl"
          >
            <div class="w-5 h-5 border-2 border-gray-300 border-t-black rounded-full animate-spin"></div>
          </div>

          <!-- PRODUCT -->
          <div v-if="item.type === 'product'" class="flex items-center gap-6">

            <img
              :src="resolveImage(item.image)"
              :alt="item.name"
              class="w-24 h-24 object-cover rounded-xl border bg-gray-100"
            />

            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-800">
                {{ item.name }}
              </h3>

              <p class="text-sm text-gray-500 mt-1">Còn hàng</p>

              <p class="text-emerald-600 font-bold mt-2">
                {{ formatCurrency(item.price) }}
              </p>
            </div>

            <div class="flex items-center gap-3">
              <button @click="$emit('decrease', item.productId)" class="btn">−</button>
              <span class="min-w-[2rem] text-center font-medium">
                {{ item.quantity }}
              </span>
              <button @click="$emit('increase', item.productId)" class="btn">+</button>
            </div>

            <div class="text-right min-w-[6rem]">
              <p class="font-semibold text-gray-800">
                {{ formatCurrency(item.price * item.quantity) }}
              </p>

              <button
                class="text-sm text-red-500 hover:underline mt-1"
                @click="handleRemove(item)"
              >
                Xóa
              </button>
            </div>
          </div>

          <!-- GIFTBOX -->
          <div v-else class="space-y-3">

            <div class="flex justify-between items-center">
              <h3 class="text-lg font-bold text-orange-600">
                {{ item.name }}
              </h3>

              <p class="font-bold text-gray-800">
                {{ formatCurrency(item.price) }}
              </p>
            </div>

            <div class="pl-4 border-l space-y-2">
              <div
                v-for="p in item.items"
                :key="p._id || p"
                class="text-sm text-gray-700 flex justify-between"
              >
                <span>- {{ p.name || p }}</span>

                <span v-if="p.price">
                  {{ formatCurrency(p.price) }}
                </span>
              </div>
            </div>

            <div class="flex gap-3 justify-end mt-2">
              <button class="text-sm text-blue-600 hover:underline" @click="editGiftBox(item)">
                ✏️ Chỉnh sửa
              </button>

              <button class="text-sm text-red-500 hover:underline" @click="handleRemove(item)">
                Xóa giỏ quà
              </button>
            </div>
          </div>
        </div>
      </transition-group>

    </div>

    <slot />
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from "vue-router"
const router = useRouter()
import noImage from '@/assets/images/no-image.png'

const editGiftBox = (item) => {
  router.push({
    path: "/gift-box",
    query: {
      mode: "edit",
      id: item.id,
      data: JSON.stringify({
        ...item,
        boxId: item.box?._id 
      })
    }
  })
}

const props = defineProps({
  items: Array
})

const emit = defineEmits(['increase', 'decrease', 'remove'])

const loadingItem = ref(null)

const handleRemove = (item) => {
  const id = item.type === 'product' ? item.productId : item.id
  loadingItem.value = id

  emit('remove', id, item.type)

  setTimeout(() => {
    loadingItem.value = null
  }, 800)
}

const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000'

const resolveImage = (image) => {
  if (!image) return noImage
  if (image.startsWith('http')) return image
  return `${IMAGE_BASE_URL}/${image.replace(/^\/?/, '')}`
}

const formatCurrency = (value) =>
  Number(value).toLocaleString('vi-VN', {
    style: 'currency',
    currency: 'VND'
  })
</script>

<style>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.25s ease;
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>