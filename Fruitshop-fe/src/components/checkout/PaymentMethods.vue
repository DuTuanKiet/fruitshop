<template>
  <div class="bg-white rounded-3xl shadow-xl p-8 md:p-10 space-y-6">
    <h2 class="text-2xl font-bold text-gray-900">Phương thức thanh toán</h2>

    <div class="space-y-4">
      <label v-for="method in methods" :key="method.value"
        class="flex items-center justify-between gap-4 p-4 rounded-2xl border cursor-pointer transition hover:shadow-md"
        :class="model === method.value ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-gray-200'">

        <div class="flex items-center gap-4">
          <input type="radio" :value="method.value" v-model="model" class="accent-emerald-600" />
          <div>
            <p class="font-semibold text-gray-900">{{ method.label }}</p>
            <p class="text-sm text-gray-500">{{ method.desc }}</p>
          </div>
        </div>

        <span class="text-2xl">{{ method.icon }}</span>
      </label>
    </div>
  </div>
</template>

<script setup>
const model = defineModel({ type: String, required: true })

const methods = [
  { value: 'vnpay', label: 'Thanh toán qua VNPay', desc: 'Thanh toán nhanh qua ngân hàng nội địa', icon: '🏦' },
  { value: 'momo', label: 'Thanh toán qua MoMo', desc: 'Ví điện tử MoMo tiện lợi', icon: '📱' },
  { value: 'cod', label: 'Thanh toán khi nhận hàng', desc: 'Trả tiền mặt khi nhận hàng', icon: '🚚' }
]
</script>
