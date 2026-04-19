const mongoose = require('mongoose');
const Cart = require('../models/carts');
const Product = require('../models/product');
const Behavior = require('../models/behavior');

/* ================== HELPER ================== */

const getProductId = (p) =>
  p.productId && p.productId._id
    ? p.productId._id.toString()
    : p.productId.toString();

const cleanCart = (cart) => ({
  userId: cart.userId,

  /* 🟢 PRODUCT */
  products: cart.products.map(p => ({
    productId: p.productId?._id || p.productId,
    name: p.productId?.name || '',
    price: p.productId?.price || 0,
    image: p.productId?.images?.[0] || '',
    quantity: p.quantity
  })),

  /* 🟣 GIFTBOX */
  giftBoxes: (cart.giftBoxes || []).map(g => ({
    _id: g._id,
    box: g.box,
    items: (g.items || []).map(p => ({
      _id: p._id || p,
      name: p.name || '',
      price: p.price || 0,
      image: p.images?.[0] || ''
    })),
    total: g.total,
    quantity: g.quantity
  }))
});

const findCart = async (userId) => {
  const cart = await Cart
    .findOne({ userId })
    .populate('products.productId');

  if (!cart) {
    throw new Error('CartNotFound');
  }

  return cart;
};

/* ================== SERVICE ================== */

exports.addToCart = async (userId, productId, quantity = 1) => {
  quantity = Number(quantity) || 1

  if (!productId || quantity <= 0) {
    throw new Error('InvalidData')
  }

  const product = await Product.findById(productId)
  if (!product) {
    throw new Error('ProductNotFound')
  }

  let cart = await Cart.findOne({ userId })

  if (!cart) {
    cart = new Cart({
      userId,
      products: [{ productId, quantity }]
    })
  } else {
    const existingProduct = cart.products.find(
      p => p.productId.toString() === productId
    )

    if (existingProduct) {
      existingProduct.quantity += quantity
    } else {
      cart.products.push({ productId, quantity })
    }
  }

  await cart.save()

  // ✅ GHI NHẬN HÀNH VI
  await Behavior.create({
    userId,
    productId,
    action: 'add_to_cart'
  })

  cart = await Cart.findOne({ userId }).populate('products.productId')
  return {
    userId: cart.userId,
    products: cart.products.map(p => ({
      productId: p.productId._id,
      name: p.productId.name,
      price: p.productId.price,
      image: p.productId.images?.[0] || '',
      quantity: p.quantity
    }))
  }
};

exports.getCart = async (userId) => {
  const cart = await Cart.findOne({ userId })
    .populate('products.productId')
    .populate('giftBoxes.items')

  if (!cart) return { products: [] }

  return cleanCart(cart)
};

exports.removeGiftBox = async (userId, giftBoxId) => {
  const cart = await Cart.findOneAndUpdate(
    { userId },
    {
      $pull: {
        giftBoxes: {
          _id: new mongoose.Types.ObjectId(giftBoxId)
        }
      }
    },
    { new: true }
  )
    .populate('products.productId')
    .populate('giftBoxes.items')

  if (!cart) throw new Error('CartNotFound')

  return cleanCart(cart)
};

exports.updateCartItem = async (userId, productId, quantity) => {
  if (quantity <= 0) {
    throw new Error('InvalidQuantity');
  }

  const cart = await findCart(userId);

  const product = cart.products.find(
    p => getProductId(p) === productId
  );

  if (!product) {
    throw new Error('ProductNotInCart');
  }

  product.quantity = quantity;
  await cart.save();

  return cleanCart(cart);
};

exports.removeCartItem = async (userId, productId) => {
  const cart = await findCart(userId);

  cart.products = cart.products.filter(
    p => getProductId(p) !== productId
  );

  await cart.save();
  return cleanCart(cart);
};

exports.clearCart = async (userId) => {
  const cart = await findCart(userId);
  cart.products = [];
  await cart.save();
  return cleanCart(cart);
};
