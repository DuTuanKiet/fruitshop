<template>
  <table class="w-full text-sm">
    <thead>
      <tr class="border-b text-gray-500">
        <th class="p-4 text-left">Ảnh</th>
        <th class="p-4 text-left">Tiêu đề</th>
        <th class="p-4">Trạng thái</th>
        <th class="p-4">Ngày đăng</th>
        <th class="p-4 text-right">Hành động</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="item in news" :key="item._id" class="border-b">
        <td class="p-4">
          <img :src="baseUrl + item.thumbnail" class="w-20 h-14 object-cover rounded-lg"/>
        </td>

        <td class="p-4 font-medium">{{ item.title }}</td>

        <td class="p-4">
  <span
    :class="[
      'px-3 py-1 rounded-full text-xs',
      item.status === 'published'
        ? 'bg-emerald-100 text-emerald-700'
        : 'bg-gray-100 text-gray-600'
    ]"
  >
    {{ item.status === 'published' ? 'Xuất bản' : 'Nháp' }}
  </span>
</td>

        <td class="p-4">
          {{ new Date(item.publishedAt).toLocaleString() }}
        </td>

        <td class="p-4 text-right space-x-2">
          <button @click="$emit('edit', item._id)" class="px-3 py-1 bg-blue-100 rounded">Sửa</button>
          <button @click="$emit('delete', item._id)" class="px-3 py-1 bg-red-100 rounded">Xóa</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({ news: Array, loading: Boolean })
const baseUrl = 'http://localhost:5000'
</script>
