<template>
  <div class="relative">
    <div class="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-10 md:p-12">
      <h2 class="text-3xl font-bold text-gray-900 mb-6">
        Gửi tin nhắn cho chúng tôi
      </h2>
      <p class="text-gray-600 mb-10">
        Vui lòng điền đầy đủ thông tin bên dưới. Đội ngũ FruitShop sẽ phản hồi bạn trong thời gian sớm nhất.
      </p>

      <form @submit.prevent="submitForm" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Họ và tên
            </label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Nhập họ và tên"
              required
              class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              v-model="form.email"
              type="email"
              placeholder="example@email.com"
              required
              class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Số điện thoại
          </label>
          <input
            v-model="form.phone"
            type="tel"
            placeholder="Nhập số điện thoại"
            class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Chủ đề
          </label>
          <select
            v-model="form.subject"
            class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
          >
            <option value="">Chọn chủ đề</option>
            <option value="support">Hỗ trợ khách hàng</option>
            <option value="order">Vấn đề đơn hàng</option>
            <option value="feedback">Góp ý – phản hồi</option>
            <option value="partnership">Hợp tác kinh doanh</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Nội dung
          </label>
          <textarea
            v-model="form.message"
            rows="5"
            placeholder="Nhập nội dung tin nhắn của bạn..."
            required
            class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none transition"
          ></textarea>
        </div>

        <button
          type="submit"
          class="w-full py-4 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-black font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:brightness-110"
        >
          Gửi liên hệ
        </button>

        <p v-if="success" class="text-green-600 text-sm mt-4 text-center">
          Tin nhắn đã được gửi thành công. Chúng tôi sẽ liên hệ lại sớm nhất.
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const success = ref(false)

function submitForm() {
  console.log('Contact form submitted:', form.value)
  success.value = true

  form.value = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  }

  setTimeout(() => {
    success.value = false
  }, 4000)
}
</script>
