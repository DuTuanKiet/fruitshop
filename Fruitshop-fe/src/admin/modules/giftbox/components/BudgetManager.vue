<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
    <div class="p-5 border-b border-emerald-50 bg-white">
      <h2 class="font-bold text-gray-700 text-lg flex items-center gap-2">
        <span class="text-emerald-500">💰</span> Khoảng giá quà
      </h2>
    </div>

    <div class="p-5">
      <div class="bg-emerald-50/50 p-4 rounded-xl mb-6 border border-emerald-100">
        <div class="flex items-center gap-2">
          <input v-model.number="newBudget.min" type="number" placeholder="Min" class="w-full p-2.5 rounded-lg border-0 shadow-sm text-sm outline-none focus:ring-2 focus:ring-emerald-400"/>
          <span class="text-emerald-300 font-bold">-</span>
          <input v-model.number="newBudget.max" type="number" placeholder="Max" class="w-full p-2.5 rounded-lg border-0 shadow-sm text-sm outline-none focus:ring-2 focus:ring-emerald-400"/>
          <button @click="addBudget" class="bg-emerald-500 text-white p-2.5 rounded-lg hover:bg-emerald-600 transition-all shadow-md shadow-emerald-100">
            ➕
          </button>
        </div>
      </div>

      <div class="space-y-3">
        <div v-for="b in budgets" :key="b._id" class="flex justify-between items-center p-4 rounded-xl border border-gray-50 hover:bg-emerald-50/30 transition-colors group">
          <span class="font-bold text-gray-700 text-sm">
            {{ b.min.toLocaleString() }}đ - {{ b.max.toLocaleString() }}đ
          </span>
          <button @click="deleteBudget(b._id)" class="text-gray-300 group-hover:text-red-400">✕</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "../services/giftboxAdmin.service"
import Swal from "sweetalert2"

const budgets = ref([])
const newBudget = ref({ min: 0, max: 0, level: "Standard" })

const loadData = async () => { budgets.value = await api.getBudgets() }
onMounted(loadData)

const addBudget = async () => {
  if (newBudget.value.max <= newBudget.value.min) return Swal.fire("Lỗi", "Giá Max phải lớn hơn Min", "warning")
  
  try {
    await api.saveBudget(newBudget.value)
    Swal.fire({ title: "Đã thêm", icon: "success", timer: 1000, showConfirmButton: false })
    newBudget.value = { min: 0, max: 0, level: "Standard" }
    loadData()
  } catch (err) {
    Swal.fire("Lỗi 404", "Backend chưa có route POST /budgets", "error")
  }
}

const deleteBudget = async (id) => {
  await api.deleteBudget(id) // Cần thêm api.deleteBudget trong file service
  loadData()
}
</script>