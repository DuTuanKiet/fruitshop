<template>
  <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-xl border border-slate-800 mb-12">
    <div class="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,white,transparent_60%)]"></div>

    <div class="relative px-8 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
      <div>
        <h1 class="text-3xl font-semibold tracking-tight">Tài khoản của tôi</h1>
        <p class="mt-2 text-sm text-slate-300 max-w-xl">
          Quản lý thông tin cá nhân, bảo mật và hoạt động tài khoản của bạn một cách an toàn.
        </p>
      </div>

      <RouterLink
        to="/"
        class="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur text-sm font-medium transition-all duration-300">
        Quay về trang chủ
      </RouterLink>
    </div>
  </div>
</template>
