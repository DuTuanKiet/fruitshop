<template>
  <AdminLayout>
    <div class="space-y-8">

      <!-- Header -->
      <div class="flex items-start justify-between">
        <div>
          <h2 class="text-2xl font-semibold text-gray-900">
            Trung tâm phân tích hành vi & hệ thống gợi ý
          </h2>
          <p class="mt-1 text-sm text-gray-500 max-w-3xl">
            Theo dõi hành vi người dùng, hiệu suất chuyển đổi và hiệu quả sản phẩm để xây dựng mô hình gợi ý thông minh, cá nhân hóa trải nghiệm và tối ưu doanh thu.
          </p>
        </div>

        <TimeRangeFilter v-model="timeRange" />
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnalyticsStatCard title="Lượt xem sản phẩm" :value="stats.totalViews" subtitle="Tổng lượt xem" />
        <AnalyticsStatCard title="Lượt thêm giỏ" :value="stats.totalAddToCart" subtitle="Hành vi mua" />
        <AnalyticsStatCard title="Lượt mua thành công" :value="stats.totalPurchases" subtitle="Đơn hàng hoàn tất" />
        <AnalyticsStatCard title="Người dùng hoạt động" :value="stats.activeUsers" subtitle="Trong khoảng thời gian chọn" />
      </div>

      <!-- Funnel + Conversion -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard title="Phễu hành vi người dùng" subtitle="Xem → Giỏ → Mua">
          <FunnelChart :data="charts.funnel" />
        </ChartCard>

        <ChartCard title="Tỷ lệ chuyển đổi tổng" subtitle="Conversion Rate">
          <ConversionChart :value="charts.conversion" />
        </ChartCard>

        <ChartCard title="Xu hướng tương tác" subtitle="Theo thời gian">
          <TrendChart :data="charts.engagement" />
        </ChartCard>
      </div>

      <!-- Trends -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Xu hướng lượt xem" subtitle="Theo thời gian">
          <LineChart :data="charts.views" />
        </ChartCard>

        <ChartCard title="Xu hướng mua hàng" subtitle="Theo thời gian">
          <LineChart :data="charts.purchases" />
        </ChartCard>
      </div>

      <!-- Product Intelligence -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Sản phẩm nổi bật" subtitle="Dựa trên hành vi người dùng">
          <TopProducts :products="topProducts" />
        </ChartCard>

        <ChartCard title="Phân tích hành vi & gợi ý chiến lược" subtitle="AI Insights">
          <BehaviorInsights :insights="insights" />
        </ChartCard>
      </div>

      <!-- Behavior Log Table -->
      <BehaviorTable :behaviors="behaviors" />

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'

import AnalyticsStatCard from '../components/AnalyticsStatCard.vue'
import ChartCard from '../components/ChartCard.vue'
import TrendChart from '../components/TrendChart.vue'
import ConversionChart from '../components/ConversionChart.vue'
import FunnelChart from '../components/FunnelChart.vue'
import LineChart from '../components/LineChart.vue'
import TopProducts from '../components/TopProducts.vue'
import BehaviorTable from '../components/BehaviorTable.vue'
import BehaviorInsights from '../components/BehaviorInsights.vue'
import TimeRangeFilter from '../components/TimeRangeFilter.vue'

import analyticsService from '../services/analytics.service'

const timeRange = ref('30d')

const stats = ref({
  totalViews: 0,
  totalAddToCart: 0,
  totalPurchases: 0,
  activeUsers: 0
})

const charts = ref({
  views: [],
  purchases: [],
  engagement: [],
  conversion: 0,
  funnel: []
})

const behaviors = ref([])
const insights = ref([])
const topProducts = ref([])

const loadData = async () => {
  const data = await analyticsService.getDashboard(timeRange.value)

  stats.value = data.stats
  charts.value = data.charts
  behaviors.value = data.behaviors
  insights.value = data.insights
  topProducts.value = data.topProducts
}

onMounted(loadData)
watch(timeRange, loadData)
</script>
