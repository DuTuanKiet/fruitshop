<template>
  <div class="bg-gray-50 min-h-full p-8 rounded-3xl">
    <form
      @submit.prevent="handleSubmit"
      class="max-w-5xl mx-auto space-y-10"
    >

      <!-- ================= THÔNG TIN CƠ BẢN ================= -->
      <section class="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <h3 class="text-xl font-semibold text-gray-800 mb-6">
          Thông tin cơ bản
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

          <!-- Title -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Tiêu đề *
            </label>
            <input
              v-model="localForm.title"
              type="text"
              class="w-full rounded-xl border border-gray-300 px-4 py-2
                     focus:ring-2 focus:ring-emerald-500
                     focus:border-emerald-500 outline-none transition"
            />
          </div>

          <!-- Status -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Trạng thái
            </label>
            <select
              v-model="localForm.status"
              class="w-full rounded-xl border border-gray-300 px-4 py-2
                     focus:ring-2 focus:ring-emerald-500
                     focus:border-emerald-500 outline-none transition"
            >
              <option value="draft">Nháp</option>
              <option value="published">Xuất bản</option>
            </select>
          </div>

        </div>

        <!-- Excerpt -->
        <div class="mt-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Mô tả ngắn *
          </label>
          <textarea
            v-model="localForm.excerpt"
            rows="3"
            class="w-full rounded-xl border border-gray-300 px-4 py-2
                   focus:ring-2 focus:ring-emerald-500
                   focus:border-emerald-500 outline-none transition resize-none"
          ></textarea>
        </div>

        <!-- Content -->
        <div class="mt-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Nội dung chi tiết
          </label>
          <textarea
            v-model="localForm.content"
            rows="6"
            class="w-full rounded-xl border border-gray-300 px-4 py-2
                   focus:ring-2 focus:ring-emerald-500
                   focus:border-emerald-500 outline-none transition resize-none"
          ></textarea>
        </div>
      </section>


      <!-- ================= MEDIA & CẤU HÌNH ================= -->
      <section class="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <h3 class="text-xl font-semibold text-gray-800 mb-6">
          Hình ảnh & Cấu hình
        </h3>

        <!-- Upload image -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-4">
            Ảnh đại diện *
          </label>

          <div class="flex flex-col md:flex-row gap-6 items-start">

            <!-- Preview box -->
            <div
              class="w-40 h-40 border-2 border-dashed border-gray-300
                     rounded-xl bg-gray-50 flex items-center justify-center
                     overflow-hidden"
            >
              <img
                v-if="previewImage"
                :src="previewImage"
                class="w-full h-full object-cover"
              />
              <span
                v-else
                class="text-gray-400 text-sm text-center px-2"
              >
                Chưa có ảnh
              </span>
            </div>

            <!-- File input -->
            <div>
              <input
                type="file"
                accept="image/*"
                @change="handleFileChange"
                class="block w-full text-sm text-gray-600
                       file:mr-4 file:py-2 file:px-4
                       file:rounded-lg file:border-0
                       file:text-sm file:font-medium
                       file:bg-emerald-50 file:text-emerald-700
                       hover:file:bg-emerald-100"
              />
              <p class="text-xs text-gray-400 mt-2">
                Chỉ hỗ trợ JPG, PNG, WEBP
              </p>
            </div>

          </div>
        </div>

        <!-- Config -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

          <!-- PublishedAt -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Ngày xuất bản
            </label>
            <input
              type="datetime-local"
              v-model="localForm.publishedAt"
              class="w-full rounded-xl border border-gray-300 px-4 py-2
                     focus:ring-2 focus:ring-emerald-500
                     focus:border-emerald-500 outline-none transition"
            />
          </div>

          <!-- Featured -->
          <div class="flex items-center gap-3 mt-8">
            <input
              type="checkbox"
              v-model="localForm.isFeatured"
              class="w-4 h-4 text-emerald-600 border-gray-300 rounded"
            />
            <label class="text-sm text-gray-700">
              Đánh dấu nổi bật
            </label>
          </div>

        </div>
      </section>


      <!-- ================= ACTIONS ================= -->
      <div class="flex justify-end gap-4">
        <button
          type="button"
          @click="$emit('cancel')"
          class="px-5 py-2 rounded-xl border border-gray-300
                 hover:bg-gray-100 transition"
        >
          Hủy
        </button>

        <button
          type="submit"
          :disabled="loading"
          class="px-6 py-2 rounded-xl bg-emerald-600
                 hover:bg-emerald-700 text-gray-900
                 transition disabled:opacity-50"
        >
          {{ loading ? 'Đang xử lý...' : 'Lưu khuyến mãi' }}
        </button>
      </div>

    </form>
  </div>
</template>

<script setup>
import { reactive, watch, ref } from 'vue'

const props = defineProps({
  promotion: Object,
  loading: Boolean
})

const emit = defineEmits(['submit', 'cancel'])

const localForm = reactive({
  title: '',
  excerpt: '',
  content: '',
  imageFile: null,
  status: 'draft',
  publishedAt: '',
  isFeatured: false
})

const previewImage = ref(null)

watch(
  () => props.promotion,
  (val) => {
    if (!val) return

    localForm.title = val.title || ''
    localForm.excerpt = val.excerpt || ''
    localForm.content = val.content || ''
    localForm.status = val.status || 'draft'
    localForm.publishedAt = val.publishedAt
      ? val.publishedAt.slice(0, 16)
      : ''
    localForm.isFeatured = val.isFeatured || false

    previewImage.value = val.image
      ? `http://localhost:5000${val.image}`
      : null
  },
  { immediate: true }
)

const handleFileChange = (e) => {
  const file = e.target.files[0]
  if (!file) return
  localForm.imageFile = file
  previewImage.value = URL.createObjectURL(file)
}

const handleSubmit = () => {
  if (!localForm.title || !localForm.excerpt) {
    alert('Vui lòng nhập đủ thông tin')
    return
  }

  emit('submit', { ...localForm })
}
</script>
