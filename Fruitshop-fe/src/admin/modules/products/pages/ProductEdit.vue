<template>
  <AdminLayout>
    <div class="space-y-8">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Chỉnh sửa sản phẩm</h2>
          <p class="text-sm text-gray-500 mt-1">
            Cập nhật thông tin, giá, hình ảnh và thuộc tính đề xuất của sản phẩm.
          </p>
        </div>

        <button
          @click="router.back()"
          class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
        >
          ← Quay lại
        </button>
      </div>

      <div v-if="loading" class="text-gray-500 text-sm">
        Đang tải dữ liệu...
      </div>

      <ProductForm
        v-else
        :modelValue="form"
        :categories="productCategories"
        :loading="saving"
        submitText="Cập nhật sản phẩm"
        @submit="update"
        @cancel="router.push('/admin/products')"
      />
    </div>
  </AdminLayout>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from '@/admin/layouts/AdminLayout.vue'
import ProductForm from '../components/ProductForm.vue'
import productService from '../services/product.service'
import categoryService from '../../categories/services/category.service'

const route = useRoute()
const router = useRouter()

const form = reactive({
  _id: null,
  name: '',
  category: '',
  originalPrice: 0,
  price: 0,
  discountPrice: null,
  stock: 0,
  shortDescription: '',
  description: '',
  attributes: {},
  images: [],
  newImages: []
})

const loading = ref(true)
const saving = ref(false)

const productCategories = ref([])
const priceCategories = ref([])

onMounted(async () => {
  try {
    const productId = route.params.id

    // ✅ LOAD TẤT CẢ CATEGORY
    const allCategories = await categoryService.getAll()
    const categoryList = allCategories?.data || allCategories || []

    // 👉 dùng để gán sản phẩm
    productCategories.value = categoryList.filter(c => c.type === 'product')

    // 👉 chỉ dùng để gợi ý giá
    priceCategories.value = categoryList.filter(c => c.type === 'price')

    // ✅ LOAD PRODUCT
    const res = await productService.getById(productId)
    const product = res?.product || res

    Object.assign(form, {
      ...product,
      category: product.category?._id || product.category || '',
      priceCategory: '', // ❌ không load từ DB
      attributes: product.attributes || {},
      images: product.images || [],
      newImages: []
    })
  } catch (err) {
    console.error('❌ Lỗi khi tải:', err)
  } finally {
    loading.value = false
  }
})


const update = async (data) => {
  try {
    saving.value = true

    const formData = new FormData()

    // ===== TEXT FIELDS =====
    formData.append('name', data.name)
    formData.append('category', data.category)
    formData.append('originalPrice', data.originalPrice)
    formData.append('price', data.price)
    if (data.discountPrice != null) formData.append('discountPrice', data.discountPrice)
    formData.append('stock', data.stock)
    if (data.shortDescription) formData.append('shortDescription', data.shortDescription)
    if (data.description) formData.append('description', data.description)

    // ===== ATTRIBUTES =====
    if (data.attributes) {
      formData.append('attributes', JSON.stringify(data.attributes))
    }

    // ===== ẢNH CŨ =====
    if (Array.isArray(data.images)) {
      formData.append('existingImages', JSON.stringify(data.images))
    }

    // ===== ẢNH MỚI =====
    if (Array.isArray(data.newImages)) {
      data.newImages.forEach(file => {
        formData.append('images', file)
      })
    }

    await productService.update(route.params.id, formData)

    alert('✅ Cập nhật sản phẩm thành công!')
    router.push('/admin/products')
  } catch (err) {
    console.error('❌ Lỗi khi cập nhật sản phẩm:', err)
    alert('Cập nhật sản phẩm thất bại!')
  } finally {
    saving.value = false
  }
}
</script>
