<template>
  <div
    v-if="products && products.length"
    class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
  >
    <ProductCard
      v-for="p in products"
      :key="p.id || p._id"
      :product="p"
    />
  </div>

  <div v-else class="text-center py-32 text-gray-500 text-lg">
    Không có sản phẩm nào để hiển thị.
  </div>
</template>

<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  products: {
    type: Array,
    required: true,
    default: () => []
  }
})
</script>
