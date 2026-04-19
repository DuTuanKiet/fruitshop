<template>
  <div class="min-h-screen w-full bg-gradient-to-br from-emerald-100 via-white to-teal-100 flex items-center justify-center px-4 overflow-hidden">
    
    <!-- Background blobs -->
    <div class="absolute -top-40 -left-40 w-[36rem] h-[36rem] bg-emerald-300/30 rounded-full blur-3xl animate-pulse"></div>
    <div class="absolute bottom-0 -right-40 w-[36rem] h-[36rem] bg-teal-300/30 rounded-full blur-3xl animate-pulse"></div>

    <!-- Card -->
    <div class="relative w-full max-w-5xl bg-white/70 backdrop-blur-2xl border border-white/40 rounded-3xl shadow-2xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden">

      <!-- Left Side (Brand / Illustration) - Desktop only -->
      <div class="hidden lg:flex flex-col justify-center px-12 py-10 bg-gradient-to-br from-emerald-600 to-teal-500 text-white">
        <div class="space-y-6 animate-fade-in-left">
          <h1 class="text-4xl font-bold leading-tight">
            FruitShop
          </h1>
          <p class="text-lg opacity-90 leading-relaxed">
            Trải nghiệm mua sắm trái cây thông minh, nhanh chóng và an toàn.
          </p>
          <ul class="space-y-3 text-base opacity-90">
            <li>✔ Gợi ý sản phẩm thông minh</li>
            <li>✔ Thanh toán nhanh chóng</li>
            <li>✔ Giao hàng trong ngày</li>
          </ul>
        </div>
      </div>

      <!-- Right Side (Form Slot) -->
      <div class="flex items-center justify-center p-8 sm:p-10 lg:p-12">
        <slot />
      </div>

    </div>
  </div>
</template>

<style scoped>
@keyframes fade-in-left {
  from {
    opacity: 0;
    transform: translateX(-40px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
.animate-fade-in-left {
  animation: fade-in-left 0.6s ease-out both;
}
</style>
