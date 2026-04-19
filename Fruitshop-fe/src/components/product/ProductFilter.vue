<template>
  <aside
    class="w-full lg:w-80 bg-white rounded-3xl shadow-md border border-gray-100 p-8 sticky top-24"
  >
    <h3 class="text-xl font-bold mb-8 text-gray-900">
      Bộ lọc sản phẩm
    </h3>

    <!-- CATEGORY -->
    <div class="mb-8">

      <h4
        class="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wide"
      >
        Danh mục
      </h4>

      <!-- Tất cả -->
      <div class="flex items-center gap-3 mb-4 cursor-pointer">
        <input
          type="radio"
          value=""
          v-model="selectedCategory"
          name="category"
          class="w-5 h-5"
        />
        <span class="text-base text-gray-700">
          Tất cả
        </span>
      </div>

      <!-- Category list -->
      <div
        v-for="c in categories"
        :key="c._id"
        class="flex items-center gap-3 mb-4 cursor-pointer"
      >
        <input
          type="radio"
          :value="c._id"
          v-model="selectedCategory"
          name="category"
          class="w-5 h-5 text-emerald-600 border-gray-300"
        />

        <span class="text-base text-gray-700">
          {{ c.name }}
        </span>
      </div>

    </div>

    <!-- APPLY -->
    <button
      @click="apply"
      class="w-full bg-emerald-600 hover:bg-emerald-700 text-gray-900 font-semibold py-3.5 rounded-xl transition shadow-md"
    >
      Áp dụng bộ lọc
    </button>

  </aside>
</template>

<script setup>

import { ref, onMounted } from "vue"
import categoryService from "@/services/category.service"

const categories = ref([])
const selectedCategory = ref("")

const emit = defineEmits(["filter"])

/* ================= LOAD CATEGORY ================= */

async function loadCategories() {

  try {

    const res = await categoryService.getAllCategories()

    const data =
      res?.data ||
      res?.data?.data ||
      res

    categories.value = Array.isArray(data)
      ? data
      : []

  } catch (error) {

    console.error("Lỗi load categories:", error)

  }

}

/* ================= APPLY FILTER ================= */

function apply() {

  emit("filter", {
    category: selectedCategory.value || null
  })

}

onMounted(loadCategories)

</script>