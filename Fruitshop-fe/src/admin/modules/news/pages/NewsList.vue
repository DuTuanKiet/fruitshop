<template>
  <AdminLayout>
    <div class="p-6 space-y-6">

      <!-- HEADER -->
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-semibold text-gray-900">Quản lý tin tức</h2>
          <p class="text-sm text-gray-500">Quản lý các bài viết liên kết báo ngoài</p>
        </div>

        <button
          @click="router.push('/admin/news/create')"
          class="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700">
          + Thêm tin
        </button>
      </div>

      <!-- TABLE -->
      <div class="bg-white rounded-xl shadow overflow-hidden">
        <NewsTable
          :news="newsList"
          :loading="loading"
          @edit="editNews"
          @delete="deleteNews"
        />
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import NewsTable from '../components/NewsTable.vue'
import newsService from '../services/news.service'

const router = useRouter()
const newsList = ref([])
const loading = ref(false)

const loadNews = async () => {
  loading.value = true
  const res = await newsService.getAll()
  newsList.value = res.data || res
  loading.value = false
}

onMounted(loadNews)

const editNews = id => router.push(`/admin/news/${id}/edit`)

const deleteNews = async id => {
  if (!confirm('Xóa tin này?')) return
  await newsService.remove(id)
  loadNews()
}
</script>
