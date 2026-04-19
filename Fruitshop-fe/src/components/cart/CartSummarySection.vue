<template>
  <div class="lg:col-span-1 self-start">
    <div
      class="bg-white p-8 rounded-2xl shadow-md
             sticky top-28
             transition-all duration-300 hover:shadow-xl"
    >
      <!-- HEADER -->
      <h2 class="text-2xl font-semibold text-gray-800 mb-6">
        Tóm tắt đơn hàng
      </h2>

      <!-- ITEMS LIST -->
      <div class="space-y-5 text-sm text-gray-600">

        <!-- 🟢 PRODUCTS -->
        <div v-if="normalItems.length">
          <p class="text-xs font-semibold text-gray-400 uppercase mb-2">
            Sản phẩm
          </p>

          <div class="space-y-3">
            <div
              v-for="item in normalItems"
              :key="item.productId"
              class="flex justify-between items-start gap-3"
            >
              <div class="flex-1">
                <p class="font-medium text-gray-800 line-clamp-1">
                  {{ item.name }}
                </p>
                <p class="text-xs text-gray-400">
                  x{{ item.quantity }}
                </p>
              </div>

              <p class="font-semibold text-gray-800 whitespace-nowrap">
                {{ formatCurrency(item.price * item.quantity) }}
              </p>
            </div>
          </div>
        </div>

        <!-- 🟣 GIFTBOX -->
        <div v-if="giftBoxItems.length" class="pt-4 border-t">

          <p class="text-xs font-semibold text-orange-500 uppercase mb-2">
            Giỏ quà
          </p>

          <div class="space-y-3">
            <div
              v-for="box in giftBoxItems"
              :key="box.id"
              class="rounded-xl border border-orange-200 bg-orange-50 p-4"
            >

              <!-- BOX HEADER -->
              <div class="flex justify-between items-start mb-2">
                <p class="font-semibold text-orange-600">
                  {{ box.name }}
                </p>

                <p class="font-bold text-gray-900 whitespace-nowrap">
                  {{ formatCurrency(box.price) }}
                </p>
              </div>

              <!-- ITEMS INSIDE -->
              <div class="space-y-1 pl-3 border-l border-orange-200">
                <div
                  v-for="p in box.items"
                  :key="p._id || p"
                  class="flex justify-between text-xs text-gray-600"
                >
                  <span class="truncate pr-2">
                    • {{ p.name || p }}
                  </span>

                  <span v-if="p.price" class="whitespace-nowrap">
                    {{ formatCurrency(p.price) }}
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      <!-- TOTAL -->
      <div class="mt-6 space-y-3">
        <hr />

        <div class="flex justify-between text-sm">
          <span class="text-gray-500">Tạm tính</span>
          <span class="font-medium text-gray-800">
            {{ formatCurrency(subtotal) }}
          </span>
        </div>

        <div class="flex justify-between text-lg font-bold text-gray-900">
          <span>Tổng cộng</span>
          <span>{{ formatCurrency(subtotal) }}</span>
        </div>
      </div>

      <!-- BUTTON -->
      <button
        class="mt-6 w-full bg-gradient-to-r from-emerald-500 to-lime-500
               text-black font-semibold py-3 rounded-xl shadow
               hover:opacity-90 transition active:scale-[0.98]"
        @click="$emit('checkout')"
      >
        Tiến hành thanh toán
      </button>

      <p class="text-xs text-gray-500 mt-4 text-center">
        Thanh toán an toàn • Bảo mật SSL
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    default: () => []
  }
})

/* 🟢 PRODUCTS */
const normalItems = computed(() =>
  props.items.filter(i => i.type === 'product')
)

/* 🟣 GIFTBOX */
const giftBoxItems = computed(() =>
  props.items.filter(i => i.type === 'giftbox')
)

/* 💰 TOTAL */
const subtotal = computed(() =>
  props.items.reduce((sum, item) => {
    if (item.type === 'product') {
      return sum + item.price * item.quantity
    }
    if (item.type === 'giftbox') {
      return sum + item.price
    }
    return sum
  }, 0)
)

/* FORMAT */
const formatCurrency = (value) =>
  Number(value || 0).toLocaleString('vi-VN') + ' đ'
</script>