<template>
  <div class="relative overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-lg p-8 flex flex-col md:flex-row md:items-center gap-8">
    <div class="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_top_right,black,transparent_60%)]"></div>

    <!-- Avatar -->
    <div class="relative shrink-0">
      <img
        :src="user.avatar || defaultAvatar"
        alt="Avatar"
        class="w-24 h-24 rounded-full object-cover border border-slate-200 shadow-sm"
      />
      <span
        class="absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-white"
        :class="user.isActive ? 'bg-emerald-500' : 'bg-slate-400'">
      </span>
    </div>

    <!-- Info -->
    <div class="relative flex-1">
      <h2 class="text-xl font-semibold text-slate-900">{{ user.name }}</h2>
      <p class="text-sm text-slate-500 mt-1">{{ user.email }}</p>

      <div class="mt-4 flex flex-wrap items-center gap-3">
        <span
          class="px-4 py-1.5 rounded-full text-xs font-semibold border"
          :class="user.role === 'admin'
            ? 'border-red-200 text-red-700 bg-red-50'
            : 'border-emerald-200 text-emerald-700 bg-emerald-50'">
          {{ user.role === 'admin' ? 'Quản trị viên' : 'Người dùng' }}
        </span>

        <span class="text-xs text-slate-500">
          Phương thức đăng nhập: {{ user.provider }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  user: { type: Object, required: true }
})

const defaultAvatar = 'https://ui-avatars.com/api/?background=0f172a&color=ffffff&name=User'
</script>
