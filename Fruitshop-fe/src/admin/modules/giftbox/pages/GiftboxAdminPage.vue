<template>
  <AdminLayout>
    <div class="p-4 md:p-6 bg-gray-50 min-h-screen">
      <div class="mb-8">
        <h1 class="text-2xl md:text-3xl font-extrabold text-gray-800 flex items-center gap-3">
          <span class="bg-orange-500 text-gray-900 p-2 rounded-lg text-xl">🎁</span>
          Cấu hình Giftbox Hệ thống
        </h1>
        <p class="text-gray-500 mt-1">Quản lý vỏ quà và các hạn mức ngân sách cho khách hàng.</p>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div class="xl:col-span-8 space-y-6">
          <BoxManager />
        </div>

        <div class="xl:col-span-4 space-y-6">
          <BudgetManager />
          <SuggestionTester />
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from "@/admin/layouts/AdminLayout.vue"
import BoxManager from "../components/BoxManager.vue"
import BudgetManager from "../components/BudgetManager.vue"
import SuggestionTester from "../components/SuggestionTester.vue"
// Đã xóa RuleManager để fix lỗi Failed to resolve component
</script>