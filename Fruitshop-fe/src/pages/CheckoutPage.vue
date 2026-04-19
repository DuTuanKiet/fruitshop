<template>
  <MainLayout>
    <CheckoutHero />

    <section
      class="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-3 gap-12"
    >
      <!-- LEFT -->
      <div class="lg:col-span-2 space-y-10">
        <CheckoutForm v-model="form" />
        <PaymentMethods v-model="paymentMethod" />
      </div>

      <!-- RIGHT -->
      <div class="space-y-8">
        <DiscountBox @apply="applyDiscount" />

        <OrderSummary
          :items="cartItems"
          :shipping="shippingFee"
          :discount="discount"
          @checkout="handleCheckout"
        />
      </div>
    </section>
  </MainLayout>
</template>

<script setup>
import { ref, onMounted, computed } from "vue"
import { useRouter, useRoute } from "vue-router"
import { toast } from "vue-sonner"

import { calcShipping } from "@/utils/shipping"

import MainLayout from "@/layouts/MainLayout.vue"
import CheckoutHero from "@/components/checkout/CheckoutHero.vue"
import CheckoutForm from "@/components/checkout/CheckoutForm.vue"
import PaymentMethods from "@/components/checkout/PaymentMethods.vue"
import DiscountBox from "@/components/checkout/DiscountBox.vue"
import OrderSummary from "@/components/checkout/OrderSummary.vue"

import { cartService } from "@/services/cart.service.js"
import orderService from "@/services/order.service.js"
import behaviorService from "@/services/behavior.service"
import productService from "@/services/product.service"

const router = useRouter()
const route = useRoute()

/* ================= STATE ================= */

const form = ref({
  fullName: "",
  phone: "",
  email: "",
  province: "",
  district: "",
  ward: "",
  addressDetail: "",
  note: "",
})

const paymentMethod = ref("cod")
const cartItems = ref([])
const discount = ref(0)
const loading = ref(false)

/* ================= SHIPPING ================= */

const shippingFee = computed(() => {
  return calcShipping(form.value.province)
})

/* ================= LOAD CART (FIX GIFTBOX) ================= */

const loadCart = async () => {
  try {
    const res = await cartService.getCart()
    const cart = res?.data?.data || res?.data || res

    if (!cart) {
      cartItems.value = []
      return
    }

    /* ===== 🟢 PRODUCT ===== */
    const products = (cart.products || []).map((p) => {
      const product = p.productId || {}

      return {
        _id: product._id || p._id,
        name: product.name || p.name || "Sản phẩm",
        price: Number(product.price || p.price || 0),
        quantity: Number(p.quantity) || 1,
        image: product.image || "",
        type: "product",
      }
    })

    /* ===== 🟣 GIFTBOX ===== */
    const giftBoxes = (cart.giftBoxes || []).map((g) => ({
      _id: g._id,
      name: `Giỏ quà: ${g.box?.name || ""}`,
      price: Number(g.total || 0),
      quantity: Number(g.quantity || 1),
      image: g.box?.images?.[0] || "",
      type: "giftbox",
      items: g.items || [],
    }))

    cartItems.value = [...products, ...giftBoxes]

  } catch (err) {
    console.error("Load cart error:", err)
    toast.error("Không thể tải giỏ hàng")
  }
}

/* ================= ON MOUNTED ================= */

onMounted(async () => {
  const isBuyNow = route.query.buyNow === "true"

if (isBuyNow) {
  try {
    const productId = route.query.productId
    const quantity = Number(route.query.quantity) || 1

    const product = await productService.getProductById(productId)

    if (!product) throw new Error("Product not found")

    cartItems.value = [
      {
        _id: product._id,
        name: product.name,
        price: Number(product.price || 0),
        quantity,
        image: product.image || "",
        type: "product",
      },
    ]

    toast.success("Mua ngay sản phẩm")

  } catch (err) {
    console.error(err)
    toast.error("Không thể tải sản phẩm")
    cartItems.value = []
  }
} else {
    await loadCart()
  }
})

/* ================= DISCOUNT ================= */

function applyDiscount(code) {
  if (code === "FRUIT10") {
    discount.value = 50000
    toast.success("Áp dụng mã giảm giá thành công ")
  } else {
    discount.value = 0
    toast.error("Mã không hợp lệ")
  }
}

/* ================= CHECKOUT ================= */

async function handleCheckout() {
  if (!validateForm()) return

  const toastId = toast.loading("Đang xử lý đơn hàng...")

  try {
    loading.value = true

    const orderData = {
      customerInfo: form.value,
      paymentMethod: paymentMethod.value,
      items: cartItems.value,
      shippingFee: shippingFee.value,
      discount: discount.value,
    }

    const res = await orderService.createOrder(orderData)

    const orderId = res?._id || res?.order?._id

    if (!orderId) {
      throw new Error("Không tạo được đơn hàng")
    }

    /* ===== TRACK ===== */
    const userId = localStorage.getItem("userId")

    if (userId) {
      for (const item of cartItems.value) {
        try {
          await behaviorService.track({
            userId,
            productId: item._id,
            action: "purchase",
          })
        } catch (err) {
          console.warn("track purchase error", err)
        }
      }
    }

    toast.success("Đặt hàng thành công 🎉", { id: toastId })

    router.push({
      path: "/checkout-success",
      query: { id: orderId },
    })

  } catch (err) {
    console.error(err)

    const message =
      err.response?.data?.message ||
      err.message ||
      "Đặt hàng thất bại"

    toast.error(message, { id: toastId })

  } finally {
    loading.value = false
  }
}

/* ================= VALIDATION ================= */

function validateForm() {
  if (!form.value.fullName.trim()) {
    toast.warning("Vui lòng nhập họ tên")
    return false
  }

  if (!form.value.phone.trim()) {
    toast.warning("Vui lòng nhập số điện thoại")
    return false
  }

  const phoneRegex = /^(0[0-9]{9})$/

  if (!phoneRegex.test(form.value.phone)) {
    toast.error("Số điện thoại không hợp lệ")
    return false
  }

  if (!form.value.province?.trim()) {
    toast.warning("Vui lòng chọn tỉnh")
    return false
  }

  if (!form.value.district?.trim()) {
    toast.warning("Vui lòng chọn huyện")
    return false
  }

  if (!form.value.ward?.trim()) {
    toast.warning("Vui lòng chọn xã")
    return false
  }

  if (!form.value.addressDetail.trim()) {
    toast.warning("Vui lòng nhập địa chỉ chi tiết")
    return false
  }

  if (!cartItems.value.length) {
    toast.error("Giỏ hàng đang trống")
    return false
  }

  return true
}
</script>