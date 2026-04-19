<template>
  <AdminLayout>
    <div class="space-y-8">
      <!-- Header -->
      <div>
        <h2 class="text-2xl font-semibold text-gray-900">Tổng quan hệ thống</h2>
        <p class="text-sm text-gray-500 mt-1">
          Theo dõi hiệu suất, hành vi người dùng và tình trạng kinh doanh theo thời gian thực.
        </p>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Người dùng" :value="stats.users" subtitle="Tổng tài khoản" />
        <StatCard title="Sản phẩm" :value="stats.products" subtitle="Đang kinh doanh" />
        <StatCard title="Đơn hàng" :value="stats.orders" subtitle="Tổng giao dịch" />
        <StatCard title="Doanh thu" :value="formatPrice(stats.revenue)" subtitle="Doanh thu toàn hệ thống" />
      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Revenue Chart -->
        <div class="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Doanh thu theo thời gian</h3>
          <RevenueChart :data="charts.revenue" />
        </div>

        <!-- User Behavior -->
        <div class="bg-white rounded-xl shadow-sm p-6">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Hành vi người dùng</h3>
          <BehaviorSummary :data="charts.behavior" />
        </div>
      </div>

      <!-- Tables -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentOrders :orders="recentOrders" />
        <TopProducts :products="topProducts" />
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import StatCard from '@/admin/modules/dashboard/components/StatCard.vue'
import RecentOrders from '@/admin/modules/dashboard/components/RecentOrders.vue'
import TopProducts from '@/admin/modules/dashboard/components/TopProducts.vue'
import RevenueChart from '@/admin/modules/dashboard/components/RevenueChart.vue'
import BehaviorSummary from '@/admin/modules/dashboard/components/BehaviorSummary.vue'
import dashboardService from '@/admin/modules/dashboard/services/dashboard.service'

const stats = ref({ users: 0, products: 0, orders: 0, revenue: 0 })
const recentOrders = ref([])
const topProducts = ref([])
const charts = ref({ revenue: [], behavior: {} })

onMounted(async () => {
  const data = await dashboardService.getOverview()
  stats.value = data.stats
  recentOrders.value = data.recentOrders
  topProducts.value = data.topProducts
  charts.value = data.charts
})

function formatPrice(v) {
  return v ? v.toLocaleString('vi-VN') + '₫' : '0₫'
}
</script>
