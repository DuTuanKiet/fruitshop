<!-- BehaviorSummary.vue -->
<template>
  <div class="space-y-4 text-sm">
    <div class="flex justify-between">
      <span class="text-gray-600">Lượt xem sản phẩm</span>
      <span class="font-medium text-gray-900">{{ data.views }}</span>
    </div>
    <div class="flex justify-between">
      <span class="text-gray-600">Lượt thêm vào giỏ</span>
      <span class="font-medium text-gray-900">{{ data.addToCart }}</span>
    </div>
    <div class="flex justify-between">
      <span class="text-gray-600">Lượt mua hàng</span>
      <span class="font-medium text-gray-900">{{ data.purchases }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({ data: Object })
</script>
