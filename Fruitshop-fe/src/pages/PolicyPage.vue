<template>
  <MainLayout>
    <section class="max-w-5xl mx-auto px-6 py-12">
      <h1 class="text-3xl font-bold text-gray-900 mb-6">
        {{ title }}
      </h1>

      <div class="prose max-w-none text-gray-700">
        <p v-if="type === 'shipping'">
          Đây là chính sách vận chuyển của cửa hàng...
        </p>
        <p v-else-if="type === 'return'">
          Đây là chính sách đổi trả và hoàn tiền...
        </p>
        <p v-else-if="type === 'payment'">
          Đây là chính sách thanh toán...
        </p>
        <p v-else-if="type === 'privacy'">
          Đây là chính sách bảo mật thông tin khách hàng...
        </p>
      </div>
    </section>
  </MainLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

const route = useRoute()
const type = computed(() => route.params.type)

const title = computed(() => {
  switch (type.value) {
    case 'shipping': return 'Chính sách vận chuyển'
    case 'return': return 'Chính sách đổi trả'
    case 'payment': return 'Chính sách thanh toán'
    case 'privacy': return 'Chính sách bảo mật'
    default: return 'Chính sách'
  }
})
</script>
