<template>

<MainLayout>

<div class="min-h-screen flex items-center justify-center bg-gray-50">

<div class="bg-white p-10 rounded-2xl shadow text-center max-w-md">

<h1 class="text-2xl font-bold text-red-600">
Thanh toán thất bại
</h1>

<p class="text-gray-600 mt-3">
Giao dịch không thành công. Vui lòng thử lại.
</p>

<div class="flex gap-4 justify-center mt-6">

<RouterLink
to="/checkout"
class="bg-red-600 text-white px-6 py-3 rounded-lg">

Thử thanh toán lại

</RouterLink>

<RouterLink
to="/products"
class="border px-6 py-3 rounded-lg">

Quay lại mua sắm

</RouterLink>

</div>

</div>

</div>

</MainLayout>

</template>

<script setup>

import MainLayout from "@/layouts/MainLayout.vue"

</script>