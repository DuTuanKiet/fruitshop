<template>
  <div class="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
    <RouterLink
      to="/account/edit"
      class="group flex items-center justify-center px-6 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-300">
      Chỉnh sửa thông tin
    </RouterLink>

    <RouterLink
      to="/account/change-password"
      class="group flex items-center justify-center px-6 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-300">
      Đổi mật khẩu
    </RouterLink>

    <button
      @click="logout"
      class="group flex items-center justify-center px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-300">
      Đăng xuất
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const logout = () => {
  localStorage.removeItem('user')
  localStorage.removeItem('token')
  router.push('/login')
}
</script>
