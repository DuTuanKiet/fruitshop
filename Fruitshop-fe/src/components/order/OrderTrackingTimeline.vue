<template>
  <div class="bg-white rounded-xl shadow-sm border p-5">
    <h2 class="text-lg font-semibold text-gray-800 mb-4">Trạng thái đơn hàng</h2>

    <div class="flex justify-between items-center">
      <template v-for="(step, index) in steps" :key="step.key">
        <div class="flex flex-col items-center flex-1">
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition"
            :class="stepClass(step.key)"
          >
            {{ index + 1 }}
          </div>
          <p class="text-xs mt-2 text-center text-gray-600">{{ step.label }}</p>
        </div>
        <div
          v-if="index < steps.length - 1"
          class="flex-1 h-0.5 mx-2"
          :class="lineClass(step.key, steps[index + 1].key)"
        ></div>
      </template>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  status: {
    type: String,
    required: true
  }
})

const steps = [
  { key: 'pending', label: 'Chờ xử lý' },
  { key: 'processing', label: 'Đang xử lý' },
  { key: 'shipping', label: 'Đang giao' },
  { key: 'delivered', label: 'Hoàn tất' }
]

function stepClass(stepKey) {
  if (isCompleted(stepKey)) return 'bg-emerald-600 text-white'
  if (props.status === stepKey) return 'bg-emerald-100 text-emerald-700'
  return 'bg-gray-200 text-gray-500'
}

function lineClass(current, next) {
  return isCompleted(current) ? 'bg-emerald-500' : 'bg-gray-200'
}

function isCompleted(stepKey) {
  const order = steps.map(s => s.key)
  return order.indexOf(stepKey) < order.indexOf(props.status)
}
</script>
