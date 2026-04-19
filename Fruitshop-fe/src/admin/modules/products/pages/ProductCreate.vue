  <template>
    <AdminLayout>
      <div class="p-6 max-w-6xl mx-auto space-y-6">
        <!-- Header -->
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-2xl font-semibold text-gray-800">Thêm sản phẩm mới</h2>
            <p class="text-sm text-gray-500 mt-1">Quản lý thông tin sản phẩm trong hệ thống</p>
          </div>
          <router-link
            to="/admin/products"
            class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
          >
            ← Quay về danh sách
          </router-link>
        </div>

        <!-- Form -->
        <ProductForm
          :modelValue="form"
          :categories="productCategories"
          :priceCategories="priceCategories"
          :loading="loading"
          @submit="create"
          @cancel="router.push('/admin/products')"
        />
      </div>
    </AdminLayout>
  </template>

  <script setup>
  import { reactive, ref, onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  import AdminLayout from '@/admin/layouts/AdminLayout.vue'
  import ProductForm from '../components/ProductForm.vue'
  import productService from '../services/product.service'
  import categoryService from '@/admin/modules/categories/services/category.service'

  const router = useRouter()
  const loading = ref(false)

  // Danh mục
  const productCategories = ref([])
  const priceCategories = ref([])

  const form = reactive({
    name: '',
    category: '',
    priceCategory: '',
    originalPrice: 0,
    price: 0,
    discountPrice: 0,
    stock: 0,
    shortDescription: '',
    description: '',
    attributes: {},
    images: []
  })

  const create = async (data) => {
    try {
      loading.value = true

      const formData = new FormData()

      // text fields
      formData.append('name', data.name)
      formData.append('category', data.category)
      formData.append('originalPrice', data.originalPrice)
      formData.append('price', data.price)
      if (data.discountPrice) formData.append('discountPrice', data.discountPrice)
      formData.append('stock', data.stock)
      if (data.shortDescription) formData.append('shortDescription', data.shortDescription)
      if (data.description) formData.append('description', data.description)

      // attributes (object)
      if (data.attributes) {
        formData.append('attributes', JSON.stringify(data.attributes))
      }

      // ảnh mới
      data.newImages.forEach(file => {
        formData.append('images', file)
      })

      await productService.create(formData)

      router.push('/admin/products')
    } catch (err) {
      console.error(err)
      alert('Tạo sản phẩm thất bại!')
    } finally {
      loading.value = false
    }
  }

  onMounted(async () => {
    try {
      const all = await categoryService.getAll()

      productCategories.value = all.filter(c => c.type === 'product')
      priceCategories.value = all.filter(c => c.type === 'price')
    } catch (err) {
      console.error('Lỗi khi tải danh mục:', err)
    }
  })
  </script>
