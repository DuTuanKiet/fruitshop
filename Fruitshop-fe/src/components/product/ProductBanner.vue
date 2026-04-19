<template>
  <section class="relative w-full min-h-[48vh] flex items-center overflow-hidden bg-white">
    <!-- Soft glow -->
    <div class="absolute -top-80 -left-80 w-[1000px] h-[1000px] bg-emerald-200/20 rounded-full blur-[240px]"></div>
    <div class="absolute -bottom-80 -right-80 w-[1000px] h-[1000px] bg-lime-200/20 rounded-full blur-[240px]"></div>

    <!-- Background image -->
    <img
      src="@/assets/images/banner1.jpg"
      alt="FruitShop Premium Collection"
      class="absolute inset-0 w-full h-full object-cover opacity-[0.08]"
    />

    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-6 py-24">
      <div class="max-w-3xl">
        <span class="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/90 backdrop-blur text-emerald-700 text-sm font-semibold shadow-md">
          🍎 FruitShop Collection
        </span>

        <h1 class="mt-10 text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
          Trái cây cao cấp cho sức khỏe gia đình bạn
        </h1>

        <p class="mt-6 max-w-2xl text-lg md:text-xl text-gray-600 leading-relaxed">
          Tuyển chọn trái cây tươi ngon, an toàn, đạt chuẩn chất lượng cao – giao nhanh mỗi ngày.
        </p>
      </div>
    </div>

    <!-- Bottom fade -->
    <div class="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
  </section>
</template>
