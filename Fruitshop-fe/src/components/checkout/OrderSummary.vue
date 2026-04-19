<template>
  <div class="bg-white rounded-3xl shadow-xl p-8 md:p-10 space-y-6">
    
    <h2 class="text-2xl font-bold text-gray-900">
      Tóm tắt đơn hàng
    </h2>

    <!-- ITEMS -->
    <div class="space-y-5">
      <div
        v-for="item in items"
        :key="item._id"
        class="border-b pb-4 last:border-b-0"
      >
        <div class="flex justify-between items-start">

          <!-- NAME + QTY -->
          <div>
            <p class="font-medium text-gray-900">
              {{ item.name }}
            </p>

            <p class="text-sm text-gray-500">
              Số lượng: x{{ item.quantity }}
            </p>
          </div>

          <!-- PRICE -->
          <p class="font-semibold text-gray-900">
            {{ format(item.price * item.quantity) }}
          </p>

        </div>

        <!-- NOTE -->
        <div class="mt-3">
          <input
            v-model="item.note"
            type="text"
            placeholder="Ghi chú cho sản phẩm này (vd: chọn quả chín...)"
            class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition text-sm"
          />
        </div>
      </div>
    </div>

    <!-- SUMMARY -->
    <div class="border-t pt-4 space-y-3 text-sm">

      <div class="flex justify-between">
        <span class="text-gray-600">Tạm tính</span>
        <span class="font-medium text-gray-900">
          {{ format(subtotal) }}
        </span>
      </div>

      <div class="flex justify-between">
        <span class="text-gray-600">Phí vận chuyển</span>
        <span class="font-medium text-gray-900">
          {{ format(shipping) }}
        </span>
      </div>

      <div
        v-if="discount > 0"
        class="flex justify-between text-emerald-600"
      >
        <span>Giảm giá</span>
        <span>-{{ format(discount) }}</span>
      </div>

    </div>

    <!-- TOTAL -->
    <div class="border-t pt-4 flex justify-between items-center text-lg font-bold">
      <span>Tổng cộng</span>
      <span class="text-emerald-600">
        {{ format(total) }}
      </span>
    </div>

    <!-- BUTTON -->
    <button
      @click="checkout"
      class="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-lime-500 text-black font-semibold shadow-xl hover:brightness-110 transition"
    >
      Xác nhận thanh toán
    </button>

  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    default: () => []
  },
  shipping: {
    type: Number,
    default: 0
  },
  discount: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['checkout'])

/* ===== SUBTOTAL ===== */
const subtotal = computed(() =>
  props.items.reduce((sum, item) => {
    const price = Number(item.price) || 0
    const qty = Number(item.quantity) || 0
    return sum + price * qty
  }, 0)
)

/* ===== TOTAL ===== */
const total = computed(() =>
  subtotal.value + props.shipping - props.discount
)

/* ===== FORMAT PRICE ===== */
function format(value) {
  return Number(value || 0).toLocaleString('vi-VN') + '₫'
}

/* ===== CHECKOUT ===== */
function checkout() {
  emit('checkout')
}
</script>