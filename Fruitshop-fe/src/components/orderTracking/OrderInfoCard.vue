<template>

<div class="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 space-y-3">

<p class="text-sm text-gray-600">
<strong class="text-gray-900">Mã đơn hàng:</strong>
{{ order.code }}
</p>

<p class="text-sm text-gray-600">
<strong class="text-gray-900">Ngày đặt:</strong>
{{ date }}
</p>

<p class="text-sm">
<strong class="text-gray-900">Trạng thái:</strong>

<span class="ml-2 font-semibold text-emerald-600">
{{ order.status }}
</span>

</p>

<p class="text-sm text-gray-600 leading-relaxed">
<strong class="text-gray-900">Địa chỉ giao hàng:</strong>
{{ order.address }}
</p>

</div>

</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
order: Object
})

const date = computed(() => {
return new Date(props.order.createdAt)
.toLocaleDateString('vi-VN')
})
</script>