<template>
  <section class="relative w-full min-h-[55vh] flex items-center justify-center overflow-hidden bg-[#fafafa]">
    <!-- Soft light background -->
    <div class="absolute -top-56 -left-56 w-[800px] h-[800px] bg-emerald-200/20 rounded-full blur-[180px]"></div>
    <div class="absolute -bottom-56 -right-56 w-[800px] h-[800px] bg-lime-200/20 rounded-full blur-[180px]"></div>

    <!-- Optional image texture -->
    <img
      src="https://images.unsplash.com/photo-1506807803488-8eafc15323ae"
      alt="Hero background"
      class="absolute inset-0 w-full h-full object-cover opacity-[0.06]"
    />

    <!-- Content -->
    <div class="relative z-10 max-w-6xl mx-auto px-6 text-center pt-24">
      <span class="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/80 backdrop-blur text-emerald-700 text-sm font-semibold shadow-md">
        🌿 FruitShop News
      </span>

      <h1 class="mt-10 text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
        Tin tức & Xu hướng trái cây
      </h1>

      <p class="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed">
        Khám phá thị trường, xu hướng tiêu dùng và kiến thức trái cây được chọn lọc kỹ lưỡng — tinh tế, chính xác và truyền cảm hứng mỗi ngày.
      </p>
    </div>

    <!-- Bottom fade -->
    <div class="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white to-transparent"></div>
  </section>
</template>
