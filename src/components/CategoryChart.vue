<template>
  <div class="category-chart">
    <div v-if="hasData" class="chart-container">
      <canvas ref="chartCanvas"></canvas>
    </div>
    <div v-else class="empty-state">
      <p>No expenses to display</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { Chart, ArcElement, Tooltip, Legend, PieController } from 'chart.js'

// Register Chart.js components
Chart.register(ArcElement, Tooltip, Legend, PieController)

const props = defineProps({
  categoryTotals: {
    type: Object,
    required: true
  }
})

const chartCanvas = ref(null)
let chartInstance = null

// Distinct colors for each category
const CATEGORY_COLORS = [
  '#FF6384',
  '#36A2EB',
  '#FFCE56',
  '#4BC0C0',
  '#9966FF',
  '#FF9F40'
]

// Check if there's any data to display
const hasData = computed(() => {
  const totals = Object.values(props.categoryTotals)
  return totals.length > 0 && totals.some(amount => amount > 0)
})

// Prepare chart data
const chartData = computed(() => {
  const categories = Object.keys(props.categoryTotals).filter(
    category => props.categoryTotals[category] > 0
  )
  const amounts = categories.map(category => props.categoryTotals[category])
  const colors = categories.map((_, index) => CATEGORY_COLORS[index % CATEGORY_COLORS.length])

  return {
    labels: categories,
    datasets: [{
      data: amounts,
      backgroundColor: colors,
      borderWidth: 2,
      borderColor: '#fff'
    }]
  }
})

// Create or update chart
function updateChart() {
  if (!chartCanvas.value || !hasData.value) {
    if (chartInstance) {
      chartInstance.destroy()
      chartInstance = null
    }
    return
  }

  if (chartInstance) {
    chartInstance.data = chartData.value
    chartInstance.update()
  } else {
    const ctx = chartCanvas.value.getContext('2d')
    chartInstance = new Chart(ctx, {
      type: 'pie',
      data: chartData.value,
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: 'bottom'
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || ''
                const value = context.parsed || 0
                return `${label}: ₱${value.toFixed(2)}`
              }
            }
          }
        }
      }
    })
  }
}

// Watch for changes in categoryTotals
watch(() => props.categoryTotals, () => {
  updateChart()
}, { deep: true })

// Initialize chart on mount
onMounted(() => {
  updateChart()
})

// Cleanup on unmount
onBeforeUnmount(() => {
  if (chartInstance) {
    chartInstance.destroy()
    chartInstance = null
  }
})
</script>

<style scoped>
.category-chart {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
}

.chart-container {
  position: relative;
  width: 100%;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.empty-state p {
  margin: 0;
  font-size: 1rem;
}
</style>
