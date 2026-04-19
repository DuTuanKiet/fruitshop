<template>
  <section class="relative w-full min-h-[55vh] flex items-center justify-center overflow-hidden bg-[#fafafa]">
    <!-- Subtle background light -->
    <div class="absolute -top-56 -left-56 w-[800px] h-[800px] bg-emerald-200/20 rounded-full blur-[180px]"></div>
    <div class="absolute -bottom-56 -right-56 w-[800px] h-[800px] bg-lime-200/20 rounded-full blur-[180px]"></div>

    <!-- Optional soft texture -->
    <img
      src="https://images.unsplash.com/photo-1506807803488-8eafc15323ae"
      alt="Background texture"
      class="absolute inset-0 w-full h-full object-cover opacity-[0.06]"
    />

    <!-- Content -->
    <div class="relative z-10 max-w-6xl mx-auto px-6 text-center pt-24">
      <!-- Eyebrow -->
      <span class="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/80 backdrop-blur text-emerald-700 text-sm font-semibold shadow-md">
        🌿 FruitShop Updates
      </span>

      <h1 class="mt-10 text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
        Thông báo & Khuyến mãi
      </h1>

      <p class="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed">
        Cập nhật chính xác và kịp thời các chương trình ưu đãi, sự kiện đặc biệt và thông báo quan trọng từ hệ thống FruitShop — được biên tập chuyên nghiệp.
      </p>

      <!-- Highlight pill -->
      <div class="mt-10 inline-flex items-center gap-3 px-7 py-3 rounded-full bg-white/90 backdrop-blur border border-gray-200 shadow-lg text-gray-700 text-sm font-medium">
        <span class="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-100 text-emerald-600">
          ⏰
        </span>
        Đợt khuyến mãi tiếp theo:
        <span class="font-semibold text-gray-900">01/02/2026</span>
      </div>
    </div>

    <!-- Bottom fade -->
    <div class="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white to-transparent"></div>
  </section>
</template>
