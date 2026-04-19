<template>
  <div class="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden">
    <LoadingSpinner v-if="loading" />

    <template v-else-if="users.length === 0">
      <EmptyState
        title="Chưa có người dùng"
        description="Hệ thống hiện chưa có người dùng nào."
      />
    </template>

    <table v-else class="w-full text-sm">
      <thead class="bg-gray-50 text-gray-600">
        <tr>
          <th class="py-3 px-4 text-left">Tên</th>
          <th class="py-3 px-4 text-left">Email</th>
          <th class="py-3 px-4 text-left">Vai trò</th>
          <th class="py-3 px-4 text-left">Trạng thái</th>
          <th class="py-3 px-4 text-right">Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="user in users"
          :key="user._id"
          class="border-t hover:bg-gray-50 transition"
        >
          <td class="py-3 px-4 font-medium">{{ user.name }}</td>
          <td class="py-3 px-4">{{ user.email }}</td>
          <td class="py-3 px-4 capitalize">{{ user.role }}</td>
          <td class="py-3 px-4">
            <span
              class="px-3 py-1 rounded-full text-xs font-semibold"
              :class="user.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'"
            >
              {{ user.isActive ? 'Hoạt động' : 'Vô hiệu hóa' }}
            </span>
          </td>
          <td class="py-3 px-4 text-right space-x-2">
            <button
              class="px-3 py-1 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
              @click="$emit('view', user._id)"
            >
              Xem
            </button>
            <button
              class="px-3 py-1 rounded-lg transition"
              :class="user.isActive
                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'"
              @click="$emit('toggleStatus', user._id)"
            >
              {{ user.isActive ? 'Khóa' : 'Mở' }}
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import EmptyState from '@/admin/modules/users/components/EmptyState.vue'
import LoadingSpinner from '@/admin/modules/users/components/LoadingSpinner.vue'

defineProps({
  users: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false }
})
</script>
