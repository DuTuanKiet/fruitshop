<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-green-100 py-12">
      <div class="container mx-auto text-center">
        <h1 class="text-4xl font-bold mb-4">Chào mừng đến với FruitShop!</h1>
        <p class="text-gray-700 mb-6">Trái cây tươi ngon, sạch và an toàn cho mọi nhà.</p>
        <button class="bg-green-600 text-white py-2 px-6 rounded hover:bg-green-700 transition">
          Mua Ngay
        </button>
      </div>
    </section>

    <!-- Products Section -->
    <section class="py-12">
      <div class="container mx-auto">
        <h2 class="text-2xl font-bold mb-6">Sản phẩm nổi bật</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <ProductCard 
            v-for="product in products" 
            :key="product.id" 
            :product="product" 
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import ProductCard from '../components/ProductCard.vue'

export default {
  name: "Home",
  components: { ProductCard },
  data() {
    return {
      products: [
        { id: 1, name: "Táo đỏ", price: 20000, image: "https://via.placeholder.com/300x200?text=Táo" },
        { id: 2, name: "Cam tươi", price: 15000, image: "https://via.placeholder.com/300x200?text=Cam" },
        { id: 3, name: "Chuối", price: 12000, image: "https://via.placeholder.com/300x200?text=Chuối" },
        { id: 4, name: "Dưa hấu", price: 30000, image: "https://via.placeholder.com/300x200?text=Dưa+hấu" },
      ]
    }
  }
}
</script>
