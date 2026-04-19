<template>
  <MainLayout>
    <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
      <AccountHeader />

      <div v-if="loading" class="text-center py-10">
        Đang tải...
      </div>

      <div v-else-if="user" class="space-y-10">
        <AccountProfileCard :user="user" />
        <AccountInfoGrid :user="user" />
        <AccountActions :user="user" />
      </div>

      <div v-else class="text-center py-10 text-red-500">
        Không thể tải thông tin tài khoản. Vui lòng đăng nhập lại.
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'

import AccountHeader from '@/components/account/AccountHeader.vue'
import AccountProfileCard from '@/components/account/AccountProfileCard.vue'
import AccountInfoGrid from '@/components/account/AccountInfoGrid.vue'
import AccountActions from '@/components/account/AccountActions.vue'

import userService from '@/services/user.service'

const router = useRouter()
const user = ref(null)
const loading = ref(true)

onMounted(async () => {
  try {
    user.value = await userService.getMe()
  } catch (err) {
    console.error('Get me failed:', err)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.replace('/login')
  } finally {
    loading.value = false
  }
})
</script>
