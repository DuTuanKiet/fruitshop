<script setup>
import logo from '@/assets/images/logo.png'
</script>

<template>
  <footer class="w-full bg-gradient-to-br from-gray-900 via-gray-900 to-black text-gray-300 relative">

    <div class="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

      <!-- Brand -->
      <div>
        <div class="flex items-center gap-3 mb-5">
          <img :src="logo" alt="FruitShop Logo" class="w-10 h-10 object-contain" />
          <h3 class="text-xl font-semibold text-white tracking-wide">FruitShop</h3>
        </div>
        <p class="text-sm leading-relaxed text-gray-400 max-w-sm">
          Trái cây tươi mỗi ngày – sống xanh mỗi phút.  
          Cam kết chất lượng, giao hàng nhanh, giá tốt mỗi ngày.
        </p>
      </div>

      <!-- Contact -->
      <div>
        <h3 class="text-xl font-semibold text-white mb-5">Liên hệ</h3>
        <ul class="space-y-4 text-sm text-gray-400">
          <li class="flex gap-3 items-start">📍 <span>123 Nguyễn Văn Cừ, TP   Cần Thơ</span></li>
          <li class="flex gap-3 items-center">📞 <span>0909 123 456</span></li>
          <li class="flex gap-3 items-center">✉️ <span>support@fruitshop.vn</span></li>
          <li class="flex gap-3 items-center">⏰ <span>8:00 – 22:00 (T2 – CN)</span></li>
        </ul>
      </div>

      <!-- Policies -->
      <div>
        <h3 class="text-xl font-semibold text-white mb-5">Chính sách</h3>
        <ul class="space-y-4 text-sm text-gray-400">
          <li><RouterLink to="/policy/shipping" class="hover:text-green-400 transition">Chính sách giao hàng</RouterLink></li>
          <li><RouterLink to="/policy/return" class="hover:text-green-400 transition">Chính sách đổi trả</RouterLink></li>
          <li><RouterLink to="/policy/payment" class="hover:text-green-400 transition">Thanh toán</RouterLink></li>
          <li><RouterLink to="/policy/privacy" class="hover:text-green-400 transition">Bảo mật thông tin</RouterLink></li>
        </ul>
      </div>

      <!-- Social + Partners -->
      <div>
        <h3 class="text-xl font-semibold text-white mb-5">Kết nối</h3>
        <div class="flex items-center gap-4 mb-8">
          <a href="#" class="w-11 h-11 flex items-center justify-center rounded-full bg-gray-800 hover:bg-blue-600 transition">
            <i class="fab fa-facebook-f"></i>
          </a>
          <a href="#" class="w-11 h-11 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-500 transition">
            <i class="fab fa-google"></i>
          </a>
          <a href="#" class="w-11 h-11 flex items-center justify-center rounded-full bg-gray-800 hover:bg-pink-500 transition">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="#" class="w-11 h-11 flex items-center justify-center rounded-full bg-gray-800 hover:bg-sky-500 transition">
            <i class="fab fa-twitter"></i>
          </a>
        </div>

        <h4 class="text-lg font-semibold text-white mb-3">Đối tác</h4>
        <div class="flex flex-wrap gap-3 text-sm text-gray-300">
          <span class="px-4 py-1.5 bg-gray-800 rounded-full">VinFruit</span>
          <span class="px-4 py-1.5 bg-gray-800 rounded-full">GreenFarm</span>
          <span class="px-4 py-1.5 bg-gray-800 rounded-full">Organic VN</span>
          <span class="px-4 py-1.5 bg-gray-800 rounded-full">Fresh Market</span>
        </div>
      </div>

    </div>

    <div class="border-t border-gray-800 py-6 text-center text-sm text-gray-400">
      © 2026 FruitShop. All rights reserved.
    </div>
  </footer>
</template>
