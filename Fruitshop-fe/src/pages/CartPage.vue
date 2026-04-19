<template>
  <MainLayout>
    <CartHero />

    <!-- CART EMPTY -->
    <section v-if="!cartItems.length && !loading" class="max-w-7xl mx-auto px-6 py-20">
      <CartEmptyState />
    </section>

    <!-- CART NORMAL -->
    <section
      v-else
      class="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10"
    >
      <div class="lg:col-span-2 space-y-6">
        <CartItemsSection
          :items="cartItems"
          :loading="loading"
          @increase="tangSoLuong"
          @decrease="giamSoLuong"
          @remove="xoaSanPham"
        />
      </div>

      <div class="lg:col-span-1">
        <CartSummarySection
          :items="cartItems"
          @checkout="denTrangThanhToan"
        />
      </div>
    </section>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue-sonner'

import MainLayout from '../layouts/MainLayout.vue'
import CartHero from '../components/cart/CartHero.vue'
import CartItemsSection from '../components/cart/CartItemsSection.vue'
import CartSummarySection from '../components/cart/CartSummarySection.vue'
import CartEmptyState from '../components/cart/CartEmptyState.vue'

import { cartService } from '../services/cart.service'

const router = useRouter()

const cartItems = ref([])
const loading = ref(false)

/* ================== LOAD GIỎ HÀNG ================== */
const loadCart = async (showToast = false) => {
  loading.value = true

  let toastId
  if (showToast) {
    toastId = toast.loading('Đang tải giỏ hàng...')
  }

  try {
    const res = await cartService.getCart()
    const cart = res?.data || res

    /* 🟢 PRODUCT */
    const normalProducts = (cart?.products || []).map(p => ({
      type: 'product',
      productId: p.productId,
      name: p.name,
      price: p.price,
      image: p.image,
      quantity: p.quantity
    }))

    /* 🟣 GIFTBOX */
    const giftBoxes = (cart?.giftBoxes || []).map(g => ({
      type: 'giftbox',
      id: g._id,
      name: `Giỏ quà: ${g.box?.name || ''}`,
      price: g.total,
      quantity: g.quantity,
      items: g.items
    }))

    cartItems.value = [...normalProducts, ...giftBoxes]

    if (showToast) {
      toast.success('Đã tải giỏ hàng', { id: toastId })
    }

  } catch (err) {
    if (err.response?.status === 401) {
      router.push('/login')
    } else {
      toast.error('Không thể tải giỏ hàng', { id: toastId })
      cartItems.value = []
    }
  } finally {
    loading.value = false
  }
}

onMounted(() => loadCart())

/* ================== XỬ LÝ ================== */

const tangSoLuong = async (productId) => {
  const item = cartItems.value.find(i => i.productId === productId)
  if (!item) return

  const toastId = toast.loading('Đang cập nhật...')

  try {
    const updatedCart =
      await cartService.updateCartItem(productId, item.quantity + 1)

    cartItems.value = updatedCart.products

    toast.success('Đã tăng số lượng', { id: toastId })

  } catch (err) {
    toast.error('Không thể cập nhật', { id: toastId })
  }
}

const giamSoLuong = async (productId) => {
  const item = cartItems.value.find(
    i => String(i.productId) === String(productId)
  )
  if (!item || item.quantity <= 1) return

  const toastId = toast.loading('Đang cập nhật...')

  try {
    const updatedCart =
      await cartService.updateCartItem(productId, item.quantity - 1)

    cartItems.value = updatedCart.products

    toast.success('Đã giảm số lượng', { id: toastId })

  } catch (err) {
    toast.error('Không thể cập nhật', { id: toastId })
  }
}

const xoaSanPham = async (id, type) => {
  const toastId = toast.loading('Đang xóa...')

  try {
    if (type === 'giftbox') {
      await cartService.removeGiftBox(id)
      toast.success('Đã xóa giỏ quà ', { id: toastId })
    } else {
      await cartService.removeCartItem(id)
      toast.success('Đã xóa sản phẩm ', { id: toastId })
    }

    await loadCart()

  } catch (err) {
    toast.error('Xóa thất bại ', { id: toastId })
  }
}

const denTrangThanhToan = () => {
  toast.success('Chuyển đến thanh toán...')
  router.push('/checkout')
}
</script>