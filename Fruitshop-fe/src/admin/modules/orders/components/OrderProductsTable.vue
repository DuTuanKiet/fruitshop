<template>
  <div class="bg-white rounded-2xl shadow p-6">

    <h3 class="text-lg font-semibold text-gray-800 mb-4">
      Danh sách sản phẩm
    </h3>

    <div class="overflow-x-auto">

      <table class="w-full text-sm">

        <thead class="border-b text-gray-500">
          <tr>
            <th class="py-2 text-left">Sản phẩm</th>
            <th class="py-2 text-left">Giá</th>
            <th class="py-2 text-left">Số lượng</th>
            <th class="py-2 text-left">Thành tiền</th>
          </tr>
        </thead>

        <tbody>

          <tr
            v-for="item in items"
            :key="item.productId"
            class="border-b hover:bg-gray-50"
          >

            <td class="py-3 flex items-center gap-3">

              <img
                :src="item.image || '/placeholder.png'"
                class="w-10 h-10 rounded object-cover"
              />

              <span class="font-medium">
                {{ item.name }}
              </span>

            </td>

            <td>{{ formatPrice(item.price) }}</td>

            <td>{{ item.quantity }}</td>

            <td class="font-semibold">
              {{ formatPrice(item.price * item.quantity) }}
            </td>

          </tr>

        </tbody>

      </table>

    </div>

  </div>
</template>

<script setup>
defineProps({
  items: Array
})

function formatPrice(v) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(v || 0)
}
</script>