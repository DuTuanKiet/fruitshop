<template>
  <form
    @submit.prevent="submit"
    class="bg-white rounded-2xl shadow-lg p-8 space-y-10 border border-gray-100"
  >
    <!-- ================= HEADER ================= -->
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-semibold text-gray-800">
        {{ isEdit ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới' }}
      </h2>
      <span
        v-if="isEdit"
        class="px-3 py-1 text-xs rounded-full bg-blue-50 text-blue-600 border border-blue-200"
      >
        ID: {{ form._id }}
      </span>
    </div>

    <!-- ================= THÔNG TIN CƠ BẢN ================= -->
    <div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-800 border-b pb-2">
        Thông tin cơ bản
      </h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Tên -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Tên sản phẩm *
          </label>
          <input
            v-model="form.name"
            required
            class="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-emerald-500 focus:border-emerald-500 transition"
            placeholder="Ví dụ: Táo Fuji Nhật"
          />
          <p v-if="errors.name" class="text-xs text-red-500 mt-1">
            {{ errors.name }}
          </p>
        </div>

        <!-- Danh mục -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Danh mục *
          </label>
          <select
            v-model="form.category"
            required
            class="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-emerald-500 focus:border-emerald-500 transition"
          >
            <option value="" disabled>-- Chọn danh mục --</option>
            <option v-for="cat in categories" :key="cat._id" :value="cat._id">
              {{ cat.name }}
            </option>
          </select>
          <p v-if="errors.category" class="text-xs text-red-500 mt-1">
            {{ errors.category }}
          </p>
        </div>
      </div>
    </div>

    <!-- ================= GIÁ ================= -->
    <div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-800 border-b pb-2">Giá</h3>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <!-- Giá gốc -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Giá gốc (VNĐ) *
          </label>
          <input
            type="text"
            :value="priceInputs.originalPrice"
            @input="onPriceTyping($event, 'originalPrice')"
            @blur="onPriceBlur('originalPrice')"
            inputmode="numeric"
            class="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-emerald-500 focus:border-emerald-500 transition"
            placeholder="100000"
          />
          <p v-if="errors.originalPrice" class="text-xs text-red-500 mt-1">
            {{ errors.originalPrice }}
          </p>
        </div>

        <!-- Giá bán -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Giá bán (VNĐ) *
          </label>
          <input
            type="text"
            :value="priceInputs.price"
            @input="onPriceTyping($event, 'price')"
            @blur="onPriceBlur('price')"
            inputmode="numeric"
            class="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-emerald-500 focus:border-emerald-500 transition"
            placeholder="90000"
          />
          <p v-if="errors.price" class="text-xs text-red-500 mt-1">
            {{ errors.price }}
          </p>
        </div>

        <!-- Giá khuyến mãi -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Giá khuyến mãi
          </label>
          <input
            type="text"
            :value="priceInputs.discountPrice"
            @input="onPriceTyping($event, 'discountPrice')"
            @blur="onPriceBlur('discountPrice')"
            inputmode="numeric"
            class="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-emerald-500 focus:border-emerald-500 transition"
            placeholder="80000"
          />
          <p v-if="errors.discountPrice" class="text-xs text-red-500 mt-1">
            {{ errors.discountPrice }}
          </p>
        </div>

        <!-- % giảm giá -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Giảm giá (%)
          </label>
          <input
            type="text"
            :value="discountPercent"
            disabled
            class="w-full rounded-lg border-gray-200 bg-gray-100 text-gray-600 cursor-not-allowed"
            placeholder="0%"
          />
        </div>
      </div>
    </div>

    <!-- ================= KHO & MÔ TẢ ================= -->
    <div class="space-y-6">
      <h3 class="text-lg font-semibold text-gray-800 border-b pb-2">
        Kho & mô tả
      </h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Tồn kho *
          </label>
          <input
            type="number"
            min="0"
            v-model.number="form.stock"
            required
            class="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-emerald-500 focus:border-emerald-500 transition"
            placeholder="100"
          />
          <p v-if="errors.stock" class="text-xs text-red-500 mt-1">
            {{ errors.stock }}
          </p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Mô tả ngắn
          </label>
          <input
            v-model="form.shortDescription"
            class="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-emerald-500 focus:border-emerald-500 transition"
            placeholder="Hiển thị ở danh sách sản phẩm"
          />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Mô tả chi tiết
        </label>
        <textarea
          v-model="form.description"
          rows="4"
          class="w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-emerald-500 focus:border-emerald-500 transition"
          placeholder="Mô tả chi tiết về sản phẩm..."
        ></textarea>
      </div>
    </div>

    <!-- ================= THUỘC TÍNH AI ================= -->
    <div class="space-y-4">
      <h3 class="text-lg font-semibold text-gray-800 border-b pb-2">
        Thuộc tính đề xuất (AI)
      </h3>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div
          v-for="attr in attributesConfig"
          :key="attr.key"
          class="bg-gray-50 border border-gray-200 rounded-xl p-4"
        >
          <label class="block text-sm font-medium text-gray-700 mb-1">
            {{ attr.label }}
          </label>
          <p class="text-xs text-gray-500 mb-2">
            {{ attr.hint }}
          </p>
          <input
            type="number"
            min="0"
            max="10"
            v-model.number="form.attributes[attr.key]"
            class="w-full rounded-lg border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 transition"
            :placeholder="attr.placeholder"
          />
        </div>
      </div>

      <p class="text-xs text-gray-400 mt-2">
        Dùng cho hệ thống gợi ý sản phẩm (recommendation).
      </p>
    </div>

    <!-- ================= HÌNH ẢNH ================= -->
    <div class="space-y-4">
      <h3 class="text-lg font-semibold text-gray-800 border-b pb-2">
        Hình ảnh (tối đa 5 ảnh)
      </h3>

      <div class="flex items-start gap-6 flex-wrap">
        <!-- Upload box -->
        <label
          class="flex flex-col items-center justify-center w-40 h-40 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-emerald-400 transition text-gray-500 bg-gray-50"
        >
          <span class="text-sm">Chọn ảnh *</span>
          <input
            type="file"
            class="hidden"
            accept="image/*"
            multiple
            @change="onFileChange"
          />
        </label>

        <!-- Preview list -->
        <div
          v-for="(img, index) in previews"
          :key="img.key"
          class="relative w-40 aspect-square"
        >
          <img
            :src="img.url"
            class="w-full h-full object-cover rounded-xl shadow border bg-white"
          />

          <!-- Remove button -->
          <button
            type="button"
            @click="removeImage(index)"
            class="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-red-500 text-gray-700 flex items-center justify-center text-sm shadow hover:bg-red-600"
            title="Xóa ảnh"
          >
            ✕
          </button>

          <!-- Badge ảnh cũ -->
          <span
            v-if="img.isExisting"
            class="absolute bottom-1 left-1 px-2 py-0.5 text-[10px] rounded bg-blue-50 text-blue-600 border border-blue-200"
          >
            Ảnh hiện tại
          </span>
        </div>
      </div>

      <p class="text-xs text-gray-500">
        Đã chọn {{ previews.length }}/5 ảnh
      </p>

      <p v-if="errors.image" class="text-xs text-red-500 mt-1">
        {{ errors.image }}
      </p>
    </div>

    <!-- ================= ACTIONS ================= -->
    <div class="flex justify-end gap-4 pt-6 border-t">
      <button
        type="button"
        class="px-6 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
        @click="$emit('cancel')"
      >
        Hủy
      </button>

      <button
        type="submit"
        :disabled="loading"
        class="px-6 py-2 rounded-lg bg-emerald-600 text-gray-700 hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {{ loading ? 'Đang lưu...' : isEdit ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm' }}
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({})
  },
  categories: {
    type: Array,
    default: () => []
  },
  loading: Boolean
})

const emit = defineEmits(['update:modelValue', 'submit', 'cancel'])

const form = ref({
  _id: null,
  name: '',
  category: '',
  originalPrice: null,
  price: null,
  discountPrice: null,
  stock: 0,
  shortDescription: '',
  description: '',
  attributes: {},
  images: []
})

const previews = ref([])
const errors = ref({})
const isEdit = computed(() => !!form.value._id)

/* ================= PRICE INPUT STATE ================= */
const priceInputs = ref({
  originalPrice: '',
  price: '',
  discountPrice: ''
})

/* ================= FORMAT ================= */
function formatVND(value) {
  if (value === null || value === undefined || value === '') return ''
  return Number(value).toLocaleString('vi-VN')
}

/* ================= FIX TRIỆT ĐỂ LỖI NHẬP ================= */
function onPriceTyping(event, field) {
  const raw = event.target.value.replace(/\D/g, '')
  priceInputs.value[field] = raw
  form.value[field] = raw ? Number(raw) : null
  emit('update:modelValue', { ...form.value })
}

function onPriceBlur(field) {
  const value = form.value[field]
  priceInputs.value[field] = value ? formatVND(value) : ''
}

/* ================= DISCOUNT PERCENT ================= */
const discountPercent = computed(() => {
  const price = Number(form.value.price)
  const discount = Number(form.value.discountPrice)
  if (!price || !discount || discount >= price) return '0%'
  const percent = Math.round(((price - discount) / price) * 100)
  return percent > 0 ? `${percent}%` : '0%'
})

/* ================= AI ATTRIBUTES CONFIG ================= */
const attributesConfig = [
  { key: 'freshness', label: 'Độ tươi', hint: 'Mức độ tươi mới của sản phẩm', placeholder: '0 - 10' },
  { key: 'sweetness', label: 'Độ ngọt', hint: 'Độ ngọt cảm nhận khi sử dụng', placeholder: '0 - 10' },
  { key: 'popularity', label: 'Độ phổ biến', hint: 'Mức độ được ưa chuộng', placeholder: '0 - 10' },
  { key: 'nutrition', label: 'Giá trị dinh dưỡng', hint: 'Mức độ bổ dưỡng', placeholder: '0 - 10' },
  { key: 'seasonality', label: 'Tính mùa vụ', hint: 'Phù hợp theo mùa', placeholder: '0 - 10' },
  { key: 'organic', label: 'Độ hữu cơ', hint: 'Mức độ sản phẩm hữu cơ', placeholder: '0 - 10' }
]

/* ================= LOAD DATA EDIT ================= */
watch(
  () => props.modelValue,
  (val) => {
    if (!val || !Object.keys(val).length) return

    form.value = {
      _id: val._id || val.id || null,
      name: val.name || '',
      category: val.category?._id || val.category || '',
      originalPrice: val.originalPrice ?? null,
      price: val.price ?? null,
      discountPrice: val.discountPrice ?? null,
      stock: val.stock || 0,
      shortDescription: val.shortDescription || '',
      description: val.description || '',
      attributes: val.attributes || {},
      images: val.images || []
    }

    priceInputs.value.originalPrice = form.value.originalPrice
      ? formatVND(form.value.originalPrice)
      : ''
    priceInputs.value.price = form.value.price
      ? formatVND(form.value.price)
      : ''
    priceInputs.value.discountPrice = form.value.discountPrice
      ? formatVND(form.value.discountPrice)
      : ''

    previews.value = []
    if (Array.isArray(val.images)) {
      val.images.forEach((url) => {
        const fullUrl = url.startsWith('http')
          ? url
          : `http://localhost:5000${url}`

        previews.value.push({
          key: url,
          url: fullUrl,
          file: null,
          isExisting: true
        })
      })
    }
  },
  { immediate: true }
)

/* ================= PRICE VALIDATION ================= */
watch(
  () => [form.value.originalPrice, form.value.price, form.value.discountPrice],
  () => {
    const original = Number(form.value.originalPrice)
    const price = Number(form.value.price)
    const discount = Number(form.value.discountPrice)

    delete errors.value.price
    delete errors.value.discountPrice

    if (!original || !price) return

    if (price < original) {
      errors.value.price = 'Giá bán không được thấp hơn giá vốn'
    }

    if (form.value.discountPrice !== null && form.value.discountPrice !== '') {
      if (discount >= price) {
        errors.value.discountPrice = 'Giá khuyến mãi phải thấp hơn giá bán'
      } else if (discount < original) {
        const loss = original - discount
        errors.value.discountPrice = `Giá khuyến mãi thấp hơn giá vốn — bạn sẽ bị lỗ ${loss.toLocaleString()} VNĐ`
      }
    }
  }
)

/* ================= IMAGE HANDLING ================= */
const onFileChange = (e) => {
  const files = Array.from(e.target.files)
  if (!files.length) return

  const remainingSlots = 5 - previews.value.length
  if (remainingSlots <= 0) {
    errors.value.image = 'Chỉ được tối đa 5 ảnh'
    return
  }

  files.slice(0, remainingSlots).forEach((file) => {
    previews.value.push({
      key: crypto.randomUUID(),
      url: URL.createObjectURL(file),
      file,
      isExisting: false
    })
  })

  if (files.length > remainingSlots) {
    errors.value.image = `Chỉ có thể thêm ${remainingSlots} ảnh nữa`
  } else {
    errors.value.image = null
  }
}

/* ================= REMOVE IMAGE ================= */
const removeImage = (index) => {
  previews.value.splice(index, 1)
}

/* ================= VALIDATION ================= */
const validate = () => {
  const errs = {}

  if (!form.value.name || !form.value.name.trim()) {
    errs.name = 'Tên sản phẩm là bắt buộc'
  }

  if (!form.value.category) {
    errs.category = 'Vui lòng chọn danh mục'
  }

  if (!previews.value.length) {
    errs.image = 'Vui lòng thêm ít nhất 1 hình ảnh'
  } else if (previews.value.length > 5) {
    errs.image = 'Tối đa 5 hình ảnh'
  }

  const original = Number(form.value.originalPrice)
  const price = Number(form.value.price)
  const discount =
    form.value.discountPrice != null && form.value.discountPrice !== ''
      ? Number(form.value.discountPrice)
      : null

  if (isNaN(original) || original <= 0) {
    errs.originalPrice = 'Giá vốn phải là số lớn hơn 0'
  }

  if (isNaN(price) || price <= 0) {
    errs.price = 'Giá bán phải là số lớn hơn 0'
  }

  if (!errs.originalPrice && !errs.price && price < original) {
    errs.price = 'Giá bán không được thấp hơn giá vốn'
  }

  if (discount != null) {
    if (isNaN(discount) || discount < 0) {
      errs.discountPrice = 'Giá khuyến mãi phải là số ≥ 0'
    } else if (discount >= price) {
      errs.discountPrice = 'Giá khuyến mãi phải thấp hơn giá bán'
    } else if (discount < original) {
      const loss = original - discount
      errs.discountPrice = `Giá khuyến mãi thấp hơn giá vốn — bạn sẽ bị lỗ ${loss.toLocaleString()} VNĐ`
    }
  }

  if (form.value.stock == null || form.value.stock < 0) {
    errs.stock = 'Tồn kho không được nhỏ hơn 0'
  }

  for (const key in form.value.attributes) {
    const val = Number(form.value.attributes[key])
    if (isNaN(val) || val < 0 || val > 10) {
      errs.attributes = 'Các thuộc tính AI phải nằm trong khoảng 0 – 10'
      break
    }
  }

  errors.value = errs
  return Object.keys(errs).length === 0
}

/* ================= SUBMIT ================= */
const submit = () => {
  if (!validate()) return

  const newFiles = previews.value
    .filter(p => !p.isExisting && p.file)
    .map(p => p.file)

  const existingImages = previews.value
    .filter(p => p.isExisting)
    .map(p => p.url.replace('http://localhost:5000', ''))

  emit('submit', {
    ...form.value,
    images: existingImages,
    newImages: newFiles
  })
}
</script>
