
<template>
  <AdminLayout>
    <div class="p-6 max-w-5xl mx-auto">
      <NewsForm
        v-if="!loading && newsData"
        :initial-data="newsData"
        @submit="updateNews"
        @cancel="router.back()"
      />
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import NewsForm from '../components/NewsForm.vue'
import newsService from '../services/news.service'

const route = useRoute()
const router = useRouter()

const newsData = ref(null)
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await newsService.getById(route.params.id)
    newsData.value = res
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})

const updateNews = async (formData) => {
  await newsService.update(route.params.id, formData)
  router.push('/admin/news')
}
</script>
