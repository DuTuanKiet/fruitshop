<template>
  <AdminLayout>
    <div class="p-6 max-w-5xl mx-auto">
      <NewsForm @submit="createNews" @cancel="router.back()" />
    </div>
  </AdminLayout>
</template>

<script setup>
import { useRouter } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import NewsForm from '../components/NewsForm.vue'
import newsService from '../services/news.service'

const router=useRouter()

const createNews=async(data)=>{
  await newsService.create(data)
  router.push('/admin/news')
}
</script>
