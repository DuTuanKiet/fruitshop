<template>
  <div class="w-full max-w-md animate-fade-in-up">
    
    <!-- Header -->
    <div class="mb-8 text-center lg:text-left">
      <h2 class="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
        Đăng nhập
      </h2>
      <p class="text-sm text-gray-500 mt-1">
        Đăng nhập để tiếp tục mua sắm tại FruitShop
      </p>
    </div>

    <!-- Form -->
    <div class="space-y-5">

      <!-- Email -->
      <div class="group relative">
        <label class="block text-xs font-semibold text-gray-600 mb-1 tracking-wide">EMAIL</label>
        <input
          v-model="email"
          type="email"
          placeholder="you@example.com"
          class="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 placeholder:text-gray-400 placeholder:italic focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition shadow-sm hover:shadow-md"
        />
        <span class="absolute inset-y-0 right-4 flex items-center text-gray-400 group-focus-within:text-emerald-500 transition">
          ✉️
        </span>
      </div>

      <!-- Password -->
      <div class="group relative">
        <label class="block text-xs font-semibold text-gray-600 mb-1 tracking-wide">MẬT KHẨU</label>
        <input
          v-model="password"
          type="password"
          placeholder="••••••••"
          class="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 placeholder:text-gray-400 placeholder:italic focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition shadow-sm hover:shadow-md"
        />
        <span class="absolute inset-y-0 right-4 flex items-center text-gray-400 group-focus-within:text-emerald-500 transition">
          🔒
        </span>
      </div>

      <div class="flex justify-end">
        <RouterLink to="/forgot-password" class="text-sm text-emerald-600 hover:underline">
          Quên mật khẩu?
        </RouterLink>
      </div>

      <!-- Login Button -->
      <button
        @click="login"
        :disabled="loading"
        class="relative w-full py-3 rounded-xl font-semibold text-black bg-gradient-to-r from-emerald-600 to-teal-500 shadow-lg hover:shadow-emerald-300/50 transition hover:scale-[1.02] active:scale-95 overflow-hidden group disabled:opacity-60 disabled:cursor-not-allowed"
        >
        <span class="relative z-10">
          {{ loading ? 'Đang đăng nhập...' : 'Đăng nhập' }}
        </span>
        <span class="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition"></span>
      </button>

      <!-- Divider -->
      <div class="flex items-center gap-3 my-4">
        <div class="flex-1 h-px bg-gray-200"></div>
        <span class="text-xs uppercase tracking-widest text-gray-400">hoặc</span>
        <div class="flex-1 h-px bg-gray-200"></div>
      </div>

      <!-- Google -->
      <button
        class="w-full py-3 flex items-center justify-center gap-3 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition shadow-sm hover:shadow-md font-medium"
      >
        <img src="https://www.svgrepo.com/show/475656/google-color.svg" class="w-5 h-5" alt="Google" />
        Đăng nhập bằng Google
      </button>

      <p class="text-center text-sm text-gray-600 mt-4">
        Chưa có tài khoản?
        <RouterLink to="/register" class="text-emerald-600 font-semibold hover:underline">
          Đăng ký ngay
        </RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../../services/auth.service'

const email = ref('')
const password = ref('')
const error = ref(null)
const loading = ref(false)

const router = useRouter()

async function login() {
  if (!email.value || !password.value) return

  loading.value = true
  error.value = null

  try {
    const res = await authService.login({
      email: email.value,
      password: password.value,
    })

    // 👉 LƯU USER & TOKEN
    localStorage.setItem('user', JSON.stringify(res.user))
    if (res.token) {
      localStorage.setItem('token', res.token)
    }

    // Chuẩn hóa role
    const role = res.user?.role?.toLowerCase?.() || res.user?.role

    if (role === 'admin') {
      router.push('/admin')
    } else {
      router.push({ name: 'UserHome' })
    }

  } catch (err) {
    error.value =
      err.response?.data?.message ||
      'Email hoặc mật khẩu không đúng. Vui lòng thử lại.'
  } finally {
    loading.value = false
  }
}

</script>

<style scoped>
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.animate-fade-in-up {
  animation: fade-in-up 0.5s ease-out both;
}
</style>
