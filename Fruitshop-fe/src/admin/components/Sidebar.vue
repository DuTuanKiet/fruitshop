<template>
  <aside
    class="w-72 h-screen flex flex-col
           bg-white/90 backdrop-blur-xl
           shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
  >
    <!-- Brand -->
    <div class="h-20 flex items-center justify-center">
      <span class="text-2xl font-extrabold tracking-wide text-emerald-600">
        FruitShop Admin
      </span>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 px-4 space-y-6">
      <!-- Tổng quan -->
      <div>
        <p class="px-4 mb-2 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
          Tổng quan
        </p>
        <div class="space-y-1">
          <SidebarLink to="/admin" label="Dashboard" />
          <SidebarLink to="/admin/analytics" label="Thống kê & Hành vi" />
        </div>
      </div>

      <!-- Quản lý -->
      <div>
        <p class="px-4 mb-2 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
          Quản lý
        </p>
        <div class="grid grid-cols-2 gap-1">
          <SidebarLink to="/admin/users" label="Người dùng" />
          <SidebarLink to="/admin/products" label="Sản phẩm" />
          <SidebarLink to="/admin/categories" label="Danh mục" />
          <SidebarLink to="/admin/promotions" label="Khuyến mãi" />
          <SidebarLink to="/admin/orders" label="Đơn hàng" />
          <SidebarLink to="/admin/news" label="Tin tức" />
          <SidebarLink to="/admin/giftbox" label="Thiết kế" />
        </div>
      </div>

      <!-- Nội dung -->
      <div>
        <p class="px-4 mb-2 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
          Nội dung
        </p>
        <div class="space-y-1">
          <SidebarLink to="/admin/feedback" label="Phản hồi & Liên hệ" />
        </div>
      </div>

      <!-- Hệ thống -->
      <div>
        <p class="px-4 mb-2 text-[11px] font-semibold tracking-widest text-gray-400 uppercase">
          Hệ thống
        </p>
        <div class="space-y-1">
          <SidebarLink to="/admin/settings" label="Cài đặt cửa hàng" />
        </div>
      </div>
    </nav>
  </aside>
</template>

<script setup>
import SidebarLink from './SidebarLink.vue'
</script>
