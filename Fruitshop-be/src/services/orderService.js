const Order = require('../models/order')
const Cart = require('../models/carts')
const Behavior = require('../models/behavior')
const Product = require('../models/product')

function getImage(item) {

  let img = item?.image || item?.images?.[0]

  if (!img) return noImage

  if (img.startsWith('http')) return img

  if (!img.startsWith('/')) {
    img = '/' + img
  }

  return `${IMAGE_BASE_URL}${img}`
}

/* ================= CREATE ORDER FROM CART ================= */

exports.createOrder = async (userId, data) => {

  const cart = await Cart.findOne({ userId })

  if (!cart || cart.products.length === 0) {
    throw new Error('CartEmpty')
  }

  const items = await Promise.all(

    cart.products.map(async (p) => {

      /* ================= CASE 1: PRODUCT ================= */
      if (p.productId) {

        const product = await Product.findById(p.productId)

        if (!product) throw new Error("ProductNotFound")

        const imageRaw =
          product.images?.[0] ||
          product.image ||
          null

        const image = imageRaw
          ? imageRaw.startsWith("/") ? imageRaw : "/" + imageRaw
          : null

        const price =
          product.discountPrice ||
          product.price ||
          product.originalPrice ||
          0

        return {
          productId: product._id,
          name: product.name,
          image,
          price,
          quantity: p.quantity,
          boxId: null,
          boxName: null
        }
      }

      /* ================= CASE 2: GIFT BOX ================= */
      if (p.boxId) {

        return {
          productId: null,
          boxId: p.boxId,
          boxName: p.boxName || "Giỏ quà",
          name: p.boxName || "Giỏ quà",
          image: p.image || null,
          price: p.price || 0,
          quantity: p.quantity || 1
        }
      }

      return null
    })
  )

  const validItems = items.filter(Boolean)

  const subtotal = validItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const shippingFee = data.shippingFee || 30000
  const discount = data.discount || 0

  const totalPrice = subtotal + shippingFee - discount

  const order = new Order({
    userId,
    items: validItems,
    customerInfo: data.customerInfo,
    paymentMethod: data.paymentMethod || "cod",
    shippingFee,
    discount,
    totalPrice
  })

  await order.save()

  /* behavior chỉ cho product */
  for (const item of validItems) {
    if (item.productId) {
      await Behavior.create({
        userId,
        productId: item.productId,
        action: "purchase"
      })
    }
  }

  cart.products = []
  await cart.save()

  return order
};

/* ================= BUY NOW ================= */

exports.createBuyNowOrder = async (userId, productId, quantity = 1, customerInfo) => {

  if (!productId || quantity <= 0) {
    throw new Error('InvalidData')
  }

  const product = await Product.findById(productId)

  if (!product) throw new Error('ProductNotFound')

  const imageRaw =
    product.images?.[0] ||
    product.image ||
    null

  const image = imageRaw
    ? imageRaw.startsWith("/") ? imageRaw : "/" + imageRaw
    : null

  const price =
    product.discountPrice ||
    product.price ||
    product.originalPrice ||
    0

  const order = new Order({
    userId,
    items: [
      {
        productId: product._id,
        name: product.name,
        image,
        price,
        quantity,
        boxId: null,
        boxName: null
      }
    ],
    customerInfo,
    totalPrice: price * quantity
  })

  await order.save()

  await Behavior.create({
    userId,
    productId,
    action: 'purchase'
  })

  return order
};

/* ================= USER ORDERS ================= */
exports.getOrdersByUser = async (userId) => {

  console.log("USER ID:", userId)

  const orders = await Order
    .find({ userId })
    .sort({ createdAt: -1 })

  console.log("FOUND ORDERS:", orders.length)

  return orders
}

/* ================= ADMIN ORDERS ================= */

exports.getAllOrders = async () => {

  return Order
    .find()
    .populate('userId', 'name email')
    .sort({ createdAt: -1 })

}

/* ================= GET ORDER ================= */

exports.getOrderById = async (orderId) => {

  const order = await Order
    .findById(orderId)
    .populate('userId', 'name email')

  if (!order) {
    throw new Error('OrderNotFound')
  }

  return order
}

/* ================= UPDATE STATUS ================= */

exports.updateStatus = async (orderId, status) => {

  const order = await Order.findById(orderId)

  if (!order) throw new Error('OrderNotFound')

  order.status = status
  await order.save()

  return order
}