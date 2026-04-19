<template>
  <div class="bg-white mt-6 pt-4 pb-6">
    <div class="max-w-5xl mx-auto px-4">
      <div class="mb-3">
        <h2 class="text-2xl font-semibold text-gray-800">Tự thiết kế giỏ quà</h2>
        <p class="text-sm text-gray-500 mt-1">Tự tay chọn lựa – tạo nên giỏ quà tinh tế và ý nghĩa</p>
        <div class="w-full bg-gray-100 h-1.5 rounded-full mt-2 overflow-hidden">
          <div class="h-full bg-orange-500 transition-all duration-500" :style="{ width: (step / 3) * 100 + '%' }" />
        </div>
      </div>

      <div class="grid lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2 bg-white rounded-5xl p-8 shadow-sm border border-gray-50">
          <h3 class="text-lg font-semibold text-gray-800 mb-6">Bước {{ step }}: {{ stepTitle }}</h3>

          <div v-if="step === 1" class="grid md:grid-cols-2 gap-4">
            <div v-for="(box, index) in boxTypes" :key="box._id" @click="form.box = box"
              class="p-5 rounded-2xl cursor-pointer border-2 transition-all" :class="form.box?._id === box._id
                ? 'border-orange-500 bg-orange-50'
                : 'border-gray-100 hover:border-orange-200'">

              <div class="aspect-video bg-gray-100 rounded-lg mb-3 overflow-hidden">
                <img v-if="box?.images?.[0] || box?.image" :src="getImg(box.images?.[0] || box.image)"
                  class="w-full h-full object-cover" @error="e => console.error('❌ IMG ERROR:', box, e)" />
              </div>

              <p class="font-bold text-gray-700">{{ box.name }}</p>
              <p class="text-orange-500 font-medium">{{ formatPrice(box.price) }}đ</p>
            </div>
          </div>
          <div v-if="step === 2">
            <div class="space-y-4 mb-6">
              <div class="flex flex-wrap gap-2">
                <button @click="selectedCategory = ''"
                  :class="!selectedCategory ? 'bg-orange-500 text-gray-600' : 'bg-gray-100 text-gray-600'"
                  class="px-4 py-2 rounded-full text-xs font-medium">Tất cả</button>
                <button v-for="cat in categories" :key="cat._id" @click="selectedCategory = cat._id"
                  :class="selectedCategory === cat._id ? 'bg-orange-500 text-gray-600' : 'bg-gray-100 text-gray-600'"
                  class="px-4 py-2 rounded-full text-xs font-medium">{{ cat.name }}</button>
              </div>

              <div class="flex items-center justify-between">
                <p class="text-sm font-medium text-gray-600">Mức ngân sách cho quà:</p>
                <select v-model="selectedBudget" class="px-3 py-2 rounded-xl border text-sm">
                  <option v-for="b in budgetLevels" :key="b._id" :value="b._id">
                    {{ b.level }} (Dưới {{ formatPrice(b.max) }}đ)
                  </option>
                </select>
              </div>

              <p class="text-xs mt-2" :class="remain < 0 ? 'text-red-500 font-bold' : 'text-gray-500'">
                Ngân sách còn lại cho vật phẩm: {{ formatPrice(remain) }}đ
              </p>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div v-for="p in suggestions" :key="p._id"
                class="border border-gray-100 rounded-2xl p-3 hover:shadow-md transition">
               <div class="aspect-square bg-gray-50 rounded-xl mb-2 overflow-hidden">
                  <img v-if="p.images?.length" :src="getImg(p.images[0])" class="w-full h-full object-cover" />
                </div>
                <p class="text-xs font-bold text-gray-700 truncate">{{ p.name }}</p>
                <p class="text-orange-500 text-sm mb-2">{{ formatPrice(p.price) }}đ</p>
                <button @click="add(p)" :disabled="isAdded(p._id) || (itemsTotal + p.price > budgetValue)"
                  class="w-full py-2 text-xs font-bold rounded-xl transition"
                  :class="isAdded(p._id) ? 'bg-green-50 text-green-600' : (itemsTotal + p.price > budgetValue ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-900 text-gray-600 hover:bg-orange-600')">
                  {{ isAdded(p._id) ? '✓ Đã thêm' : '+ Thêm quà' }}
                </button>
              </div>
            </div>
            <FancyPagination v-if="totalPages > 1" :currentPage="page" :totalPages="totalPages"
              @update:page="changePage" />
          </div>

          <div v-if="step === 3" class="space-y-4">

            <div class="bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-200">

              <!-- Box -->
              <div class="flex justify-between py-2 border-b border-gray-100">
                <span class="text-gray-500 text-sm">
                  Vỏ hộp: {{ form.box?.name }}
                </span>
                <span class="font-medium">
                  {{ formatPrice(form.box?.price) }}đ
                </span>
              </div>

              <!-- Items -->
              <div class="flex justify-between py-2 border-b border-gray-100">
                <span class="text-gray-500 text-sm">
                  Tổng cộng {{ form.items.length }} món
                </span>
                <span class="font-medium">
                  {{ formatPrice(finalPricing.itemsTotal) }}đ
                </span>
              </div>

              <!-- Total -->
              <div class="flex justify-between pt-4">
                <span class="text-lg font-bold">Tổng thanh toán:</span>
                <span class="text-2xl font-bold text-orange-600">
                  {{ formatPrice(finalPricing.total) }}đ
                </span>
              </div>

            </div>

            <!-- ✅ LIST ITEM (quan trọng cho UX) -->
            <div class="bg-white border rounded-2xl p-4">
              <h4 class="font-semibold mb-3 text-gray-700">Danh sách sản phẩm</h4>

              <div v-for="item in form.items" :key="item._id" class="flex justify-between text-sm py-1">
                <span class="text-gray-600 truncate">
                  {{ item.name }}
                </span>
                <span class="font-medium">
                  {{ formatPrice(item.price) }}đ
                </span>
              </div>
            </div>

          </div>
          <div class="flex justify-between pt-10">
            <button v-if="step > 1" @click="step--" class="text-gray-400 font-medium hover:text-gray-700">← Quay
              lại</button>
            <div v-else></div>
            <button v-if="step < 3" @click="nextStep"
              class="bg-orange-500 text-gray-600 px-10 py-3 rounded-2xl font-bold hover:bg-orange-600">Tiếp theo
              →</button>
            <button v-if="step === 3" @click="submit"
              class="bg-green-600 text-gray-600 px-10 py-3 rounded-2xl font-bold hover:bg-green-700">Xác nhận vào giỏ
            </button>
          </div>
        </div>

        <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 h-fit sticky top-24">
          <h4 class="font-bold text-gray-800 mb-4">Giỏ quà tạm tính</h4>
          <div v-if="!form.box && form.items.length === 0" class="text-center py-10 text-gray-400 text-sm">Chưa có sản
            phẩm nào...</div>
          <div v-if="form.box" class="mb-4 pb-4 border-b border-gray-50 flex gap-3">
            <img v-if="(form.box?.images && form.box.images[0]) || form.box?.image"
              :src="getImg(form.box?.images?.[0] || form.box?.image)" class="w-12 h-12 rounded-lg object-cover" />
            <div class="flex-1">
              <span class="text-sm font-bold block">{{ form.box.name }}</span>
              <span class="text-xs text-orange-500">{{ formatPrice(form.box.price) }}đ</span>
            </div>
          </div>

          <div class="space-y-3">
            <div v-for="(item, i) in form.items" :key="item._id" class="flex gap-3 items-center text-sm">
              <img :src="getImg(item?.images?.[0])" class="w-10 h-10 rounded-lg object-cover" />
              <div class="flex-1 min-w-0">
                <p class="text-gray-600 truncate">{{ item.name }}</p>
                <p class="text-xs font-bold">{{ formatPrice(item.price) }}đ</p>
              </div>
              <button @click="remove(i)" class="text-red-300 hover:text-red-500">✕</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, computed, nextTick } from "vue"
import { toast } from "vue-sonner"
import { useRoute } from "vue-router"

import FancyPagination from "@/components/pagination/FancyPagination.vue"
import giftboxService from "@/services/giftbox.service"
import productService from "@/services/product.service"

/* ================= ROUTE ================= */
const route = useRoute()

const editDataFromUrl = ref(null)

/* ================= STATE ================= */
const step = ref(1)
const page = ref(1)
const totalPages = ref(1)
const limit = 6

const boxTypes = ref([])
const categories = ref([])
const budgetLevels = ref([])
const suggestions = ref([])
const pricing = ref(null)

const selectedCategory = ref("")
const selectedBudget = ref("")

const form = ref({
  box: null,
  items: []
})

function changePage(newPage) {
  page.value = newPage
}

const isEditHydrating = ref(false)

const finalPricing = computed(() => {
  // Nếu API có pricing → dùng API
  if (pricing.value) return pricing.value

  // Fallback frontend
  const boxPrice = form.value.box?.price || 0
  const items = itemsTotal.value

  return {
    itemsTotal: items,
    total: items + boxPrice
  }
})
/* ================= FLAGS ================= */
const loadingProducts = ref(false)
const isHydrated = ref(false)

/* ================= PROPS ================= */
const props = defineProps({
  editData: Object,
  allProducts: Array 
})

/* ================= COMPUTED ================= */
const stepTitle = computed(() => {
  if (step.value === 1) return "Chọn vỏ hộp"
  if (step.value === 2) return "Chọn sản phẩm"
  return "Xác nhận"
})

const normalizedEditData = computed(() => {
  if (!editDataFromUrl.value) return null

  return {
    boxId: route.query.id,
    items: (editDataFromUrl.value.items || []).map(i => ({
      productId: i._id,
      quantity: i.quantity || 1
    }))
  }
})
// watch(
//   normalizedEditData,
//   async (val) => {
//     if (!val) return

//     await hydrateEditData(val)
//   },
//   { immediate: true }
// )

const selectedBudgetObj = computed(() =>
  budgetLevels.value.find(b => b._id === selectedBudget.value)
)

const budgetValue = computed(() =>
  selectedBudgetObj.value?.max ?? 999999999
)

const itemsTotal = computed(() =>
  form.value.items.reduce((s, i) => s + (i.price || 0), 0)
)

const remain = computed(() => budgetValue.value - itemsTotal.value)

/* ================= IMAGE ================= */
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

const getImg = (path) => {
  if (!path) return `${BASE_URL}/uploads/placeholder.png`
  if (typeof path !== "string") return `${BASE_URL}/uploads/placeholder.png`

  if (path.startsWith("http")) return path

  let clean = path.replace(/\\/g, "/")
  if (!clean.startsWith("/")) clean = "/" + clean

  return `${BASE_URL}${clean}`
}

/* ================= FORMAT ================= */
const formatPrice = (val) =>
  new Intl.NumberFormat("vi-VN").format(val || 0)

/* ================= LOAD PRODUCTS (FIXED) ================= */
async function loadProducts() {
  if (isEditHydrating.value) return
  if (step.value !== 2) return
  if (loadingProducts.value) return

  loadingProducts.value = true

  try {
    console.log("🔥 loadProducts called")

    const res = await giftboxService.getProducts({
      budgetId: selectedBudget.value || undefined,
      category: selectedCategory.value || undefined,
      page: page.value,
      limit
    })

    const raw = res?.data ?? res
    const payload = raw?.data ?? raw
    const products = payload?.products ?? []

    suggestions.value = products.map(p => ({
      ...p,
      images: Array.isArray(p.images)
        ? p.images
        : p.image
          ? [p.image]
          : []
    }))

    totalPages.value = payload?.totalPages || 1

    console.log("📦 PRODUCTS LOADED:", suggestions.value.length)

  } catch (e) {
    console.error("❌ loadProducts error:", e)
    suggestions.value = []
  } finally {
    loadingProducts.value = false
  }
}

/* ================= INIT ================= */
const initialized = ref(false)

onMounted(async () => {
  if (initialized.value) return
  initialized.value = true

  try {
    const raw = route.query.data

    if (raw) {
      const parsed = JSON.parse(decodeURIComponent(raw))
      console.log("🎯 DATA FROM URL:", parsed)

      editDataFromUrl.value = parsed
      // step.value = 2  
    }
  } catch (err) {
    console.error("❌ Parse URL data failed:", err)
  }

  try {
    const [boxesRes, budgetsRes, catsRes] = await Promise.all([
      giftboxService.getBoxes(),
      giftboxService.getBudgets(),
      giftboxService.getCategories()
    ])

    const unwrap = (res) => res?.data?.data || res?.data || res || []

    boxTypes.value = unwrap(boxesRes)
    budgetLevels.value = unwrap(budgetsRes)
    categories.value = unwrap(catsRes)

    if (budgetLevels.value.length) {
      selectedBudget.value = budgetLevels.value[0]._id
    }

    console.log("BOXES:", boxTypes.value)
    console.log("BUDGETS:", budgetLevels.value)
    console.log("CATEGORIES:", categories.value)

  } catch (err) {
    console.error("init error:", err)
  }
})

watch([step, selectedCategory, selectedBudget, page], async ([s]) => {
  if (isEditHydrating.value) return
  if (s !== 2) return

  await loadProducts()
})

// watch(
//   [step, selectedCategory, selectedBudget, page],
//   async ([s]) => {
//     if (s !== 2) return

//     await loadProducts()
//   }
// )

/* ================= EDIT MODE ================= */
// const hydrateEditData = async (val) => {
//   if (!val || isHydrated.value) return

//   isEditHydrating.value = true

//   // 1. set box trước
//   const foundBox = boxTypes.value.find(b => b._id === val.boxId)

//   if (foundBox) {
//     form.value.box = foundBox
//   } else {
//     console.warn("⚠️ Box chưa load kịp")
//   }

//   // 2. set items
//   form.value.items = (editDataFromUrl.value.items || []).map(i => ({
//     _id: i._id,
//     name: i.name,
//     price: i.price,
//     images: i.image ? [i.image] : [],
//     quantity: i.quantity || 1
//   }))

//   // 3. auto budget
//   const total = form.value.items.reduce((s, i) => s + i.price, 0)
//   const foundBudget = budgetLevels.value.find(b => total <= b.max)
//   if (foundBudget) {
//     selectedBudget.value = foundBudget._id
//   }

//   isHydrated.value = true

//   // 4. chuyển step sau khi data ready
//   await nextTick()
//   step.value = 2

//   // 5. bật lại loadProducts
//   isEditHydrating.value = false

//   await nextTick()
//   await loadProducts()
// }

// bản ổn
const hydrateEditData = async (val) => {
  if (!val || isHydrated.value) return

  let retry = 0
  // while (
  // (!boxTypes.value.length || !props.allProducts?.length) &&
  // retry < 10) 
  {
    await new Promise(r => setTimeout(r, 150))
    retry++
  }

  isEditHydrating.value = true

await nextTick()
step.value = 2

await nextTick()
await loadProducts()

isEditHydrating.value = false

  const foundBox = boxTypes.value.find(b => b._id === val.boxId)

if (foundBox) {
  form.value.box = foundBox
  // step.value = 2
} else {
  console.warn("⚠️ Box chưa load kịp")
}

  form.value.items = []

  console.log("EDIT DATA:", val)
console.log("BOX TYPES:", boxTypes.value)
form.value.items = (editDataFromUrl.value.items || []).map(i => ({
  _id: i._id,
  name: i.name,
  price: i.price,
  images: i.image ? [i.image] : [],
  quantity: i.quantity || 1
}))

  // for (const item of val.items || []) {
  //   const product = props.allProducts?.find(
  //     p => String(p._id) === String(item.productId)
  //   )
  //   if (product) {
  //     form.value.items.push({
  //       ...product,
  //       quantity: item.quantity || 1
  //     })
  //   }
  // }

  // auto chọn budget phù hợp với tổng items
  const total = form.value.items.reduce((s, i) => s + i.price, 0)
// const total = val.items.reduce((s, i) => {
//   const p = props.allProducts.find(p => p._id === i.productId)
//   return s + (p?.price || 0)
// }, 0)

const foundBudget = budgetLevels.value.find(b => total <= b.max)

if (foundBudget) {
  selectedBudget.value = foundBudget._id
}
// if (budgetLevels.value.length) {
//   selectedBudget.value = budgetLevels.value[0]._id
// }

  isHydrated.value = true

  await nextTick()
  await loadProducts()
}

/* ================= WATCH EDIT DATA ================= */
watch(
  [() => editDataFromUrl.value, () => boxTypes.value.length],
  async ([editData, boxLen]) => {
    if (!editData || !boxLen) return
    if (isEditHydrating.value) return

    await hydrateEditData({
      boxId: route.query.id,
      items: editData.items
    })
  },
  { immediate: true }
)

// watch(
//   [() => editDataFromUrl.value, () => boxTypes.value],
//   async ([editData, boxes]) => {
//     if (!editData) return
//     if (!boxes.length) return

//     await hydrateEditData({
//       boxId: route.query.id,
//       items: editData.items
//     })
//   },
//   { immediate: true }
// )

// watch(
//   // [() => props.editData, () => boxTypes.value, () => props.allProducts],
//   async ([editData, boxes, products]) => {
//     if (!editData) return
//     if (!boxes.length || !products?.length) return

//     await hydrateEditData(editData)
//   },
//   { immediate: true }
// )

/* ================= ACTIONS ================= */
const isAdded = (id) =>
  form.value.items.some(i => String(i._id) === String(id))

function add(p) {
  if (isAdded(p._id)) return toast.warning("Đã tồn tại")

  if (itemsTotal.value + p.price > budgetValue.value)
    return toast.error("Vượt ngân sách")

  form.value.items.push({
    ...p,
    images: Array.isArray(p.images) ? p.images : []
  })
}

function remove(i) {
  form.value.items.splice(i, 1)
}

/* ================= NEXT STEP ================= */
async function nextStep() {
  if (step.value === 1 && !form.value.box)
    return toast.warning("Chọn box")

  if (!form.value.box) {
    console.error("❌ BOX NULL:", form.value.box)
    return toast.error("Box chưa load xong")
  }

  if (step.value === 2 && !form.value.items.length)
    return toast.warning("Chọn sản phẩm")

if (step.value === 2) {
  const res = await giftboxService.build({
    boxId: form.value.box._id,
    items: form.value.items.map(i => i._id)
  })

  console.log("🔥 BUILD RESPONSE:", res)

  pricing.value = res?.data?.data?.pricing || null
}

  step.value++
}
// async function nextStep() {
//   if (step.value === 1 && !form.value.box)
//     return toast.warning("Chọn box")

//   if (step.value === 2 && !form.value.items.length)
//     return toast.warning("Chọn sản phẩm")

//   if (step.value === 2) {
    
//     const res = await giftboxService.build({
//       boxId: form.value.box._id,
//       items: form.value.items.map(i => i._id)
//     })

//     console.log("🔥 BUILD RESPONSE:", res)
//     pricing.value = res?.data?.data?.pricing
//   }

//   step.value++
// }

/* ================= SUBMIT ================= */
async function submit() {
  const payload = {
    boxId: form.value.box._id,
    items: form.value.items.map(i => i._id),
    mode: route.query.mode,
    giftBoxId: route.query.id
  }

  if (route.query.mode === "edit") {
    await giftboxService.updateGiftBox(payload.giftBoxId, payload)
  } else {
    await giftboxService.addToCart(payload)
  }

  window.location.href = "/cart"
}
</script>