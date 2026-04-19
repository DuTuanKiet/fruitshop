<template>
  <div class="text-center max-w-md mx-auto">

    <img
      src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
      class="w-40 mx-auto mb-8 opacity-80"
    />

    <h2 class="text-3xl font-semibold text-gray-800 mb-3">
      Giỏ hàng của bạn đang trống
    </h2>

    <p class="text-gray-500 mb-8">
      Bạn chưa thêm sản phẩm nào vào giỏ hàng.
    </p>

    <router-link
      to="/products"
      class="inline-flex items-center justify-center bg-emerald-600 text-white font-semibold px-10 py-4 rounded-2xl hover:bg-emerald-700 transition shadow-sm hover:shadow-md"
    >
      Bắt đầu mua sắm
    </router-link>

  </div>
</template>