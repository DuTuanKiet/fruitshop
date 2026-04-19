<template>
  <div class="min-h-screen flex bg-gradient-to-br from-[#f7fafc] via-[#f9fbfd] to-[#eef3f8]">
    <AdminSidebar />

    <div class="flex-1 flex flex-col relative">
      <AdminHeader />

      <main class="flex-1 px-8 py-8 overflow-y-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import AdminSidebar from '@/admin/components/Sidebar.vue'
import AdminHeader from '@/admin/components/AdminHeader.vue'
</script>
