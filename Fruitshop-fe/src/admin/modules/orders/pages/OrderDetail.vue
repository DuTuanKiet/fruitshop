<template>

<AdminLayout>

<div class="space-y-6">

<!-- BACK -->

<button
class="text-sm text-emerald-600 hover:underline"
@click="$router.back()"
>
← Quay lại
</button>

<!-- LOADING -->

<div
v-if="loading"
class="text-center py-20 text-gray-500"
>
Đang tải đơn hàng...
</div>

<!-- CONTENT -->

<div v-else class="space-y-6">

<OrderInfoCard
:order="order"
@updateStatus="updateStatus"
/>

<OrderItemsTable
:items="order.items"
/>

</div>

</div>

</AdminLayout>

</template>

<script setup>

import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import OrderInfoCard from '../components/OrderInfoCard.vue'
import OrderItemsTable from '../components/OrderItemsTable.vue'

import orderService from '../services/order.service'

const route = useRoute()

const order = ref({
items: [],
userId: {}
})

const loading = ref(true)

/* ================= LOAD ORDER ================= */

onMounted(async () => {

try {

const data = await orderService.getById(route.params.id)

order.value = data

} catch (err) {

console.error('Lỗi tải đơn hàng:', err)

} finally {

loading.value = false

}

})

/* ================= UPDATE STATUS ================= */

const updateStatus = async (status) => {

try {

await orderService.updateStatus(order.value._id, status)

order.value.status = status

} catch (err) {

console.error('Lỗi cập nhật trạng thái:', err)

}

}

</script>