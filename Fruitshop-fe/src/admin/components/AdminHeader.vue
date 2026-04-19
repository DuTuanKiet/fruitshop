<template>
  <header
    class="h-20 flex items-center justify-between px-10 bg-white/70 backdrop-blur-xl shadow-sm"
  >
    <div>
      <h1 class="text-xl font-semibold text-gray-800 tracking-tight">
        Bảng điều khiển quản trị
      </h1>
      <p class="text-sm text-gray-500">
        Quản lý toàn bộ hệ thống trong một giao diện duy nhất
      </p>
    </div>

    <div class="flex items-center gap-6">
      <span class="text-sm text-gray-600">
        Xin chào, <strong>Admin</strong>
      </span>

      <button
        @click="logout"
        class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black
               font-medium shadow-md hover:shadow-lg hover:from-emerald-600 hover:to-teal-600
               transition-all duration-300"
      >
        Đăng xuất
      </button>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function logout() {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>
