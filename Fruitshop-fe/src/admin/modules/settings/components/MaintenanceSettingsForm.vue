<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-6">

    <div>
      <h2 class="text-xl font-semibold text-gray-800">
        Chế độ bảo trì
      </h2>
      <p class="text-sm text-gray-500">
        Tạm khóa hệ thống đối với khách hàng
      </p>
    </div>

    <label class="flex items-center gap-3 cursor-pointer">
      <input
        type="checkbox"
        v-model="modelValue.maintenanceMode"
        class="w-5 h-5 text-blue-600"
      />
      <span class="font-medium text-gray-700">
        Bật chế độ bảo trì
      </span>
    </label>

    <div v-if="modelValue.maintenanceMode">
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Thông báo hiển thị
      </label>
      <textarea
        v-model="modelValue.maintenanceMessage"
        rows="3"
        class="w-full px-4 py-3 border border-gray-300 rounded-xl
               focus:ring-2 focus:ring-blue-500 focus:border-blue-500
               outline-none transition resize-none"
      ></textarea>
    </div>

  </div>
</template>

<script setup>
defineProps(['modelValue'])
</script>