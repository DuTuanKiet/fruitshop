<template>
  <section class="relative w-full min-h-[55vh] flex items-center justify-center overflow-hidden bg-[#fafafa]">
    
    <!-- background -->
    <div class="absolute -top-48 -left-48 w-[700px] h-[700px] bg-emerald-200/25 rounded-full blur-[160px]"></div>
    <div class="absolute -bottom-48 -right-48 w-[700px] h-[700px] bg-lime-200/25 rounded-full blur-[160px]"></div>

    <img
      src="https://images.unsplash.com/photo-1604908554164-5e1ecae35eaa"
      class="absolute inset-0 w-full h-full object-cover opacity-[0.04]"
    />

    <!-- CONTENT -->
    <div class="relative z-10 max-w-7xl mx-auto px-6 pt-22 text-center">

      <span class="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/80 backdrop-blur text-emerald-700 text-sm font-semibold shadow-sm">
        🛒 Giỏ hàng
      </span>

      <h1 class="mt-10 text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
        Giỏ hàng của bạn
      </h1>

      <p class="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed">
        Kiểm tra sản phẩm đã chọn, cập nhật số lượng và tiến hành thanh toán an toàn — nhanh chóng, minh bạch và đáng tin cậy.
      </p>

    </div>

    <div class="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
  </section>
</template>