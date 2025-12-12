<template>
  <div class="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4 flex flex-col">
    
    <!-- Badge (New / Sale) -->
    <div v-if="product.badge" class="absolute bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full top-2 left-2">
      {{ product.badge }}
    </div>

    <!-- Product Image -->
    <img 
      :src="product.image" 
      :alt="product.name" 
      class="w-full h-48 object-cover rounded-lg mb-4"
    >

    <!-- Product Info -->
    <div class="flex-1 flex flex-col justify-between">
      <h3 class="text-lg font-semibold mb-2">{{ product.name }}</h3>
      <p class="text-green-600 font-bold mb-3">{{ formatPrice(product.price) }} VND</p>

      <!-- Add to Cart Button -->
      <button 
        class="mt-auto w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
      >
        Add to Cart
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductCard",
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  methods: {
    formatPrice(value) {
      // Format số với dấu phẩy cho dễ nhìn
      return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
  }
}
</script>
