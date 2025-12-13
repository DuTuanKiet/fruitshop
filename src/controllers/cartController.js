const Cart = require('../models/carts');

const getProductId = (p) =>
  p.productId._id ? p.productId._id.toString() : p.productId.toString();

const findCart = async (userId) => {
  const cart = await Cart.findOne({ userId }).populate('products.productId');
  if (!cart) throw new Error('CartNotFound');
  return cart;
};

exports.addToCart = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  if (!userId || !productId || quantity <= 0)
    return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        products: [{ productId, quantity }]
      });
    } else {
      const product = cart.products.find(
        p => getProductId(p) === productId
      );

      if (product) product.quantity += quantity;
      else cart.products.push({ productId, quantity });
    }

    await cart.save();

    res.status(200).json({
      message: 'Thêm vào giỏ hàng thành công!',
      cart: cleanCart(cart)
    });
  } catch {
    res.status(500).json({ error: 'Lỗi khi thêm sản phẩm vào giỏ hàng' });
  }
};

exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId }).populate('products.productId');
    if (!cart) return res.status(404).json({ error: 'Không tìm thấy giỏ hàng!' });
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Lỗi khi lấy giỏ hàng!' });
  }
};

exports.updateCartItem = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ error: 'Không tìm thấy giỏ hàng!' });

    const product = cart.products.find(p => p.productId.toString() === productId);
    if (!product) return res.status(404).json({ error: 'Sản phẩm không tồn tại trong giỏ hàng!' });

    product.quantity = quantity;
    await cart.save();

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Lỗi khi cập nhật giỏ hàng!' });
  }
};

exports.removeCartItem = async (req, res) => {
  const { userId, productId } = req.body;

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ error: 'Không tìm thấy giỏ hàng!' });

    cart.products = cart.products.filter(p => p.productId.toString() !== productId);
    await cart.save();

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Lỗi khi xóa sản phẩm khỏi giỏ!' });
  }
};