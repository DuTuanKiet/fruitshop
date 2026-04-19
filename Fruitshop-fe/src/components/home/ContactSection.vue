<script setup>
import { ref } from 'vue';

const name = ref('');
const email = ref('');
const message = ref('');

function submit() {
  alert('Đã gửi liên hệ! (demo)');
  name.value = '';
  email.value = '';
  message.value = '';
}
</script>

<template>
  <section class="bg-gray-50 py-16 px-4">
    <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

      <!-- Thông tin liên hệ -->
      <div>
        <h3 class="text-3xl font-bold text-green-700 mb-6">Liên hệ</h3>
        <p class="text-gray-700 mb-3">📧 Email: support@fruitshop.vn</p>
        <p class="text-gray-700 mb-3">📞 Hotline: 0909 123 456</p>
        <p class="text-gray-700 mb-3">📍 Địa chỉ: 123 Nguyễn Văn Cừ, TP Cần Thơ</p>

        <div class="mt-8 text-gray-600 text-sm leading-relaxed">
          Chúng tôi luôn sẵn sàng lắng nghe mọi góp ý và hỗ trợ bạn nhanh nhất có thể.
          Hãy để FruitShop đồng hành cùng bạn trong hành trình sống xanh và khỏe mạnh.
        </div>
      </div>

      <!-- Form liên hệ -->
      <form
        @submit.prevent="submit"
        class="bg-white p-8 rounded-2xl shadow-lg"
      >
        <h3 class="text-2xl font-semibold text-gray-800 mb-6">
          Gửi liên hệ
        </h3>

        <div class="mb-4">
          <input
            v-model="name"
            type="text"
            placeholder="Họ tên"
            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
        </div>

        <div class="mb-4">
          <input
            v-model="email"
            type="email"
            placeholder="Email"
            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
        </div>

        <div class="mb-6">
          <textarea
            v-model="message"
            rows="4"
            placeholder="Nội dung"
            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          class="w-full bg-green-600 text-black py-3 rounded-lg font-semibold border border-gray-300 hover:bg-green-700 hover:border-green-700 transition duration-200 shadow-sm hover:shadow-md"
        >
          Gửi liên hệ
        </button>
      </form>

    </div>
  </section>
</template>
