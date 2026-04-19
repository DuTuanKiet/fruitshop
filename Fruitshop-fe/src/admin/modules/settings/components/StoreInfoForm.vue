<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-6">

    <div>
      <h2 class="text-xl font-semibold text-gray-800">
        Thông tin cửa hàng
      </h2>
      <p class="text-sm text-gray-500">
        Thông tin hiển thị cho khách hàng
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Tên cửa hàng
        </label>
        <input
          v-model="modelValue.storeName"
          type="text"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 outline-none transition"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Email liên hệ
        </label>
        <input
          v-model="modelValue.contactEmail"
          type="email"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 outline-none transition"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Hotline
        </label>
        <input
          v-model="modelValue.hotline"
          type="text"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 outline-none transition"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Logo URL
        </label>
        <input
          v-model="modelValue.logo"
          type="text"
          class="w-full px-4 py-3 border border-gray-300 rounded-xl
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 outline-none transition"
        />
      </div>

    </div>

    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Địa chỉ
      </label>
      <textarea
        v-model="modelValue.address"
        rows="3"
        class="w-full px-4 py-3 border border-gray-300 rounded-xl
               focus:ring-2 focus:ring-blue-500 focus:border-blue-500
               outline-none transition resize-none"
      ></textarea>
    </div>

    <div v-if="modelValue.logo" class="pt-4 border-t">
      <p class="text-sm text-gray-500 mb-2">Xem trước logo</p>
      <img
        :src="modelValue.logo"
        class="h-16 object-contain border rounded-lg p-2 bg-gray-50"
      />
    </div>

  </div>
</template>

<script setup>
defineProps(['modelValue'])
</script>