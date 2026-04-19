<template>
  <transition name="fade">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
    >
      <div class="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-bold text-gray-900">
            {{ form._id ? 'Cập nhật danh mục' : 'Thêm danh mục mới' }}
          </h2>
          <button
            @click="emit('close')"
            class="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="submit" class="space-y-4">
          <!-- Name -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Tên danh mục
            </label>
            <input
              v-model.trim="form.name"
              type="text"
              class="w-full rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-emerald-500"
              placeholder="VD: Trái cây nhập khẩu"
            />
          </div>

          <!-- Type -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Loại danh mục
            </label>
            <select
              v-model="form.type"
              class="w-full rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-emerald-500"
            >
              <option value="">-- Chọn loại --</option>
              <option value="product">Danh mục sản phẩm</option>
              <option value="price">Danh mục theo giá</option>
            </select>
          </div>

          <!-- Price Range -->
          <div v-if="form.type === 'price'" class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Giá tối thiểu
              </label>
              <input
                v-model="form.minPrice"
                type="number"
                min="0"
                class="w-full rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Giá tối đa
              </label>
              <input
                v-model="form.maxPrice"
                type="number"
                min="0"
                class="w-full rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-emerald-500"
              />
            </div>
          </div>

          <!-- Actions -->
          <div class="flex justify-end gap-3 pt-4">
            <button
              type="button"
              @click="emit('close')"
              class="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
            >
              Hủy
            </button>

            <button
              type="submit"
              class="px-4 py-2 rounded-lg bg-emerald-600 text-gray-900 hover:bg-emerald-700"
            >
              {{ form._id ? 'Cập nhật' : 'Lưu' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  open: Boolean,
  category: Object
})

const emit = defineEmits(['saved', 'close'])

const form = reactive({
  _id: null,
  name: '',
  type: '',
  minPrice: null,
  maxPrice: null
})

/* RESET FORM */
const resetForm = () => {
  Object.assign(form, {
    _id: null,
    name: '',
    type: '',
    minPrice: null,
    maxPrice: null
  })
}

/* LOAD DATA EDIT */
watch(() => props.open, (open) => {
  if (!open) return

  if (props.category) {
    Object.assign(form, {
      _id: props.category._id,
      name: props.category.name,
      type: props.category.type,
      minPrice: props.category.minPrice ?? null,
      maxPrice: props.category.maxPrice ?? null
    })
  } else {
    resetForm()
  }
})

/* 🔥 Khi đổi type phải clear giá */
watch(() => form.type, (type) => {
  if (type !== 'price') {
    form.minPrice = null
    form.maxPrice = null
  }
})

/* 🔥 Chuẩn hóa dữ liệu trước khi gửi */
const submit = () => {

  if(!form.name){
    alert("Tên danh mục không được trống")
    return
  }

  if(!form.type){
    alert("Phải chọn loại danh mục")
    return
  }

  const payload = {
    _id: form._id,
    name: form.name.trim(),
    type: form.type
  }

  if(form.type === 'price'){

    if(form.minPrice == null || form.maxPrice == null){
      alert("Nhập khoảng giá")
      return
    }

    payload.minPrice = Number(form.minPrice)
    payload.maxPrice = Number(form.maxPrice)

  }

  emit('saved',payload)
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
