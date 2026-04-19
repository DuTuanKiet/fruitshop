<template>
  <div class="bg-white rounded-2xl shadow overflow-hidden">
    <table class="w-full text-sm">
      <thead>
        <tr class="border-b text-gray-500 text-left">
          <th class="p-4">Khách hàng</th>
          <th class="p-4">Email</th>
          <th class="p-4">Tiêu đề</th>
          <th class="p-4 text-center">Trạng thái</th>
          <th class="p-4 text-right">Hành động</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="fb in feedbacks"
          :key="fb._id"
          class="border-b hover:bg-gray-50 transition"
        >
          <td class="p-4 font-medium">{{ fb.name }}</td>
          <td class="p-4">{{ fb.email }}</td>
          <td class="p-4">{{ fb.subject || '-' }}</td>

          <td class="p-4 text-center">
            <span
              :class="[
                'px-3 py-1 rounded-full text-xs font-medium',
                fb.status === 'pending'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-emerald-100 text-emerald-700'
              ]"
            >
              {{ fb.status === 'pending' ? 'Chưa trả lời' : 'Đã trả lời' }}
            </span>
          </td>

          <td class="p-4 text-right">
            <button
              @click="$emit('view', fb._id)"
              class="px-3 py-1 bg-blue-100 hover:bg-blue-200 rounded-lg"
            >
              Xem
            </button>
          </td>
        </tr>

        <tr v-if="!feedbacks.length">
          <td colspan="5" class="p-6 text-center text-gray-400">
            Không có phản hồi nào
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  feedbacks: {
    type: Array,
    default: () => []
  }
})
</script>