<template>
  <div class="bg-white rounded-xl shadow-sm p-4">
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue"
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
} from "chart.js"

Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
)

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  }
})

const chartCanvas = ref(null)
let chartInstance = null

function renderChart() {
  if (!chartCanvas.value) return

  if (chartInstance) {
    chartInstance.destroy()
  }

  const labels = props.data.map(i => i.month || i.label)
  const revenues = props.data.map(i => i.revenue)

  chartInstance = new Chart(chartCanvas.value, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Doanh thu",
          data: revenues,
          borderColor: "#3b82f6",
          backgroundColor: "rgba(59,130,246,0.15)",
          tension: 0.4,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false
        },

        tooltip: {
          callbacks: {
            label: function(context) {
              const value = context.raw
              return value.toLocaleString("vi-VN") + "₫"
            }
          }
        }
      },

      scales: {
        y: {
          ticks: {
            callback: function(value) {
              return value.toLocaleString("vi-VN") + "₫"
            }
          }
        }
      }
    }
  })
}

onMounted(renderChart)

watch(
  () => props.data,
  () => {
    renderChart()
  },
  { deep: true }
)
</script>

<style scoped>
div {
  height: 260px;
}
</style>