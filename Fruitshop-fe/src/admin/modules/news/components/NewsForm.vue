<template>
  <form @submit.prevent="submit" class="max-w-6xl mx-auto space-y-6">

    <!-- CARD: CONTENT -->
    <section class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 class="text-lg font-semibold mb-6">📝 Nội dung bài viết</h2>

      <div class="grid grid-cols-2 gap-6">

        <!-- Title -->
        <div class="col-span-2">
          <label class="text-sm font-medium text-gray-600 mb-2 block">
            Tiêu đề *
          </label>
          <input
            v-model="local.title"
            placeholder="Nhập tiêu đề bài viết..."
            class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>

        <!-- Source URL -->
        <div class="col-span-2">
          <label class="text-sm font-medium text-gray-600 mb-2 block">
            Link bài báo *
          </label>
          <input
            v-model="local.sourceUrl"
            placeholder="https://..."
            class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>

      </div>
    </section>


    <!-- CARD: IMAGE + PUBLISH -->
    <section class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div class="grid grid-cols-2 gap-8 items-start">

        <!-- IMAGE -->
        <div>
          <h3 class="font-semibold mb-4">🖼 Hình đại diện *</h3>

          <div
            class="relative border-2 border-dashed border-gray-200 rounded-xl p-4 cursor-pointer hover:border-emerald-400 transition text-center h-56 flex items-center justify-center"
            @dragover.prevent
            @drop.prevent="onDrop"
            @click="fileInput.click()"
          >
            <input
              type="file"
              ref="fileInput"
              class="hidden"
              accept="image/*"
              @change="onFile"
            />

            <div v-if="!preview" class="text-gray-400">
              <p>Kéo ảnh vào đây</p>
              <p class="text-xs mt-1">hoặc click để chọn</p>
            </div>

            <img
              v-else
              :src="preview"
              class="absolute inset-0 w-full h-full object-cover rounded-xl"
            />
          </div>

          <button
            v-if="preview"
            type="button"
            class="text-sm text-red-500 mt-3 hover:underline"
            @click="removeImage"
          >
            Xóa ảnh
          </button>
        </div>

        <!-- PUBLISH -->
        <div>
          <h3 class="font-semibold mb-4">⚙️ Xuất bản</h3>

          <div class="space-y-5">

            <div>
              <label class="text-sm font-medium text-gray-600 mb-2 block">
                Trạng thái
              </label>
              <select
                v-model="local.status"
                class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="draft">Nháp</option>
                <option value="published">Xuất bản</option>
              </select>
            </div>

            <div>
              <label class="text-sm font-medium text-gray-600 mb-2 block">
                Thời gian đăng
              </label>
              <input
                type="datetime-local"
                v-model="local.publishedAt"
                class="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

          </div>
        </div>

      </div>
    </section>


    <!-- ACTION -->
    <div class="flex justify-end gap-4 pt-4">

      <button
        type="button"
        class="px-6 py-2 border border-gray-300 rounded-xl hover:bg-gray-50"
        @click="$emit('cancel')"
      >
        Hủy
      </button>

      <button
        :disabled="loading"
        class="px-8 py-2 bg-emerald-600 text-gray-900 rounded-xl hover:bg-emerald-700 transition disabled:opacity-50"
      >
        {{ loading ? 'Đang lưu...' : 'Lưu bài viết' }}
      </button>

    </div>

  </form>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'

/* ================= PROPS ================= */
const props = defineProps({
  initialData: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['submit','cancel'])

/* ================= STATE ================= */
const loading = ref(false)
const fileInput = ref()
const preview = ref(null)

const local = reactive({
  title: '',
  sourceUrl: '',
  image: null,
  status: 'published',
  publishedAt: ''
})

/* ================= LOAD DATA WHEN EDIT ================= */
watch(
  () => props.initialData,
  (val) => {
    if (!val) return

    local.title = val.title
    local.sourceUrl = val.sourceUrl
    local.status = val.status || 'published'

    local.publishedAt = val.publishedAt
      ? new Date(val.publishedAt).toISOString().slice(0,16)
      : ''

    preview.value = val.thumbnail
      ? 'http://localhost:5000' + val.thumbnail
      : null
  },
  { immediate: true }
)

/* ================= IMAGE HANDLING ================= */
const onFile = e => handleFile(e.target.files[0])
const onDrop = e => handleFile(e.dataTransfer.files[0])

function handleFile(file){
  if(!file) return

  if(!file.type.startsWith('image/')){
    alert('File phải là hình ảnh')
    return
  }

  if(file.size > 5 * 1024 * 1024){
    alert('Ảnh phải nhỏ hơn 5MB')
    return
  }

  local.image = file
  preview.value = URL.createObjectURL(file)
}

function removeImage(){
  local.image = null
  preview.value = null
}

/* ================= SUBMIT ================= */
async function submit(){

  if(!local.title.trim()){
    alert('Tiêu đề không được để trống')
    return
  }

  if(!local.sourceUrl.trim()){
    alert('Link bài báo không được để trống')
    return
  }

  if(!preview.value){
    alert('Phải chọn hình đại diện')
    return
  }

  loading.value = true

  const formData = new FormData()

  formData.append('title', local.title)
  formData.append('sourceUrl', local.sourceUrl)
  formData.append('status', local.status)

  if(local.publishedAt){
    formData.append('publishedAt', local.publishedAt)
  }

  // chỉ gửi image nếu user chọn mới
  if(local.image){
    formData.append('image', local.image)
  }

  emit('submit', formData)

  loading.value = false
}
</script>