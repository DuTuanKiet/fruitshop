<template>
  <MainLayout>

    <section class="max-w-3xl mx-auto px-6 py-24 text-center">

      <div class="bg-white shadow-xl rounded-3xl p-12">

        <div class="text-6xl mb-6">🎉</div>

        <h1 class="text-3xl font-bold text-gray-900 mb-4">
          Đặt hàng thành công!
        </h1>

        <p class="text-gray-600 mb-6">
          Cảm ơn bạn đã mua hàng tại cửa hàng của chúng tôi.
          Đơn hàng của bạn đang được xử lý.
        </p>

        <div v-if="orderId" class="mb-8 text-sm text-gray-500">
          Mã đơn hàng: <span class="font-semibold text-gray-800">{{ orderId }}</span>
        </div>

        <div class="flex flex-col md:flex-row gap-4 justify-center">

          <RouterLink
            to="/"
            class="px-6 py-3 rounded-xl bg-emerald-600 text-black font-semibold hover:bg-emerald-700 transition"
          >
            Về trang chủ
          </RouterLink>

          <RouterLink
            to="/my-orders"
            class="px-6 py-3 rounded-xl border border-gray-300 font-semibold hover:bg-gray-50 transition"
          >
            Xem đơn hàng
          </RouterLink>

        </div>

      </div>

    </section>

  </MainLayout>
</template>

<script setup>
import { useRoute } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

const route = useRoute()

const orderId = route.query.id
</script>