<template>
  <section class="relative overflow-hidden bg-[#fafafa]">
    <!-- Subtle background accents -->
    <div class="absolute -top-40 -left-40 w-[600px] h-[600px] bg-emerald-200/20 rounded-full blur-[160px]"></div>
    <div class="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-lime-200/20 rounded-full blur-[160px]"></div>

    <div class="relative max-w-7xl mx-auto px-6 py-28">
      <div class="max-w-4xl mx-auto text-center">
        <!-- Eyebrow -->
        <span class="inline-block mb-4 text-xs font-semibold uppercase tracking-wider text-emerald-600">
          Newsletter
        </span>

        <h2 class="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
          Đừng bỏ lỡ tin tức trái cây mới nhất
        </h2>

        <p class="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
          Nhận những bài viết được biên tập kỹ lưỡng, xu hướng thị trường và kiến thức sức khỏe — trực tiếp trong hộp thư của bạn, mỗi tuần.
        </p>

        <!-- Form -->
        <form class="mt-12 max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-4">
          <div class="relative w-full">
            <input
              type="email"
              placeholder="Nhập địa chỉ email của bạn"
              class="w-full px-6 py-4 rounded-full border border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-emerald-100 focus:border-emerald-400 transition"
            />
          </div>

          <button
            type="submit"
            class="w-full sm:w-auto px-8 py-4 rounded-full bg-gray-900 text-black font-semibold tracking-wide hover:bg-gray-800 transition shadow-lg shadow-black/10"
          >
            Đăng ký ngay
          </button>
        </form>

        <!-- Trust signals -->
        <p class="mt-6 text-sm text-gray-500">
          Không spam. Có thể hủy bất kỳ lúc nào. Nội dung được biên tập bởi đội ngũ FruitShop.
        </p>
      </div>
    </div>
  </section>
</template>
