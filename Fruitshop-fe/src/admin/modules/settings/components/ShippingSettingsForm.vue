<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-6">

    <div>
      <h2 class="text-xl font-semibold text-gray-800">
        Cài đặt vận chuyển
      </h2>
      <p class="text-sm text-gray-500">
        Thiết lập phí và điều kiện miễn phí
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Phí vận chuyển (VNĐ)
        </label>
        <input
          type="number"
          v-model.number="modelValue.shippingFee"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 outline-none transition"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Miễn phí từ (VNĐ)
        </label>
        <input
          type="number"
          v-model.number="modelValue.freeShippingThreshold"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 outline-none transition"
        />
      </div>

    </div>

    <div class="bg-gray-50 border rounded-xl p-4 text-sm text-gray-600">
      Miễn phí ship khi đơn ≥
      <strong>
        {{ new Intl.NumberFormat('vi-VN').format(modelValue.freeShippingThreshold || 0) }} ₫
      </strong>
    </div>

  </div>
</template>

<script setup>
defineProps(['modelValue'])
</script>