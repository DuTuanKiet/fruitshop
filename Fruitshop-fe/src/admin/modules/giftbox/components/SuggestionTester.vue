<template>
  <div class="bg-white p-4 rounded-xl shadow">
    <h2 class="font-semibold mb-3 text-gray-700">🔍 Test gợi ý theo Budget</h2>

    <select v-model="selectedBudgetId" class="border p-2 rounded w-full mb-3 text-sm">
      <option v-for="bg in budgets" :key="bg._id" :value="bg._id">
        {{ bg.level }} ({{ bg.min.toLocaleString() }} - {{ bg.max.toLocaleString() }}đ)
      </option>
    </select>

    <button @click="fetchProducts" class="w-full bg-orange-500 text-white py-2 rounded">
      Lấy sản phẩm
    </button>

    <div class="mt-4 space-y-2 max-h-64 overflow-auto">
      <div v-for="p in products" :key="p._id" class="border rounded-lg p-2 flex justify-between">
        <span>{{ p.name }}</span>
        <span class="text-orange-600 font-bold">{{ p.price.toLocaleString() }}đ</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import service from "../services/giftboxAdmin.service"

const budgets = ref([])
const selectedBudgetId = ref("")
const products = ref([])

onMounted(async () => {
  budgets.value = await service.getBudgets()
  if (budgets.value.length > 0) selectedBudgetId.value = budgets.value[0]._id
})

const fetchProducts = async () => {
  if (!selectedBudgetId.value) return
  products.value = await service.getSuggestions(selectedBudgetId.value)
}
</script>