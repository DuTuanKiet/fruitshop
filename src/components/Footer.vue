<template>
  <footer class="bg-green-100 text-gray-800 py-10">
    <div class="container mx-auto grid md:grid-cols-3 gap-8">

      <!-- About -->
      <div>
        <h2 class="text-2xl font-bold mb-3 text-green-700">FruitShop</h2>
        <p class="text-gray-700">
          Trái cây tươi ngon, sạch và an toàn cho mọi nhà.
        </p>
      </div>

      <!-- Links -->
      <div>
        <h3 class="text-xl font-semibold mb-2 text-green-700">Links</h3>
        <ul class="space-y-1">
          <li><a href="#" class="hover:text-green-900 transition">Home</a></li>
          <li><a href="#" class="hover:text-green-900 transition">Products</a></li>
          <li><a href="#" class="hover:text-green-900 transition">About</a></li>
          <li><a href="#" class="hover:text-green-900 transition">Contact</a></li>
        </ul>
      </div>

      <!-- Contact -->
      <div>
        <h3 class="text-xl font-semibold mb-2 text-green-700">Contact</h3>
        <p>Email: support@fruitshop.com</p>
        <p>Phone: 0123-456-789</p>
        <p>Address: 123 Fruit Street, VietNam</p>
      </div>

    </div>

    <div class="text-center text-gray-600 mt-8 text-sm">
      &copy; 2025 FruitShop. All rights reserved.
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
};
</script>
