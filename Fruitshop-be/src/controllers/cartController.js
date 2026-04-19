const cartService = require('../services/cartService')

exports.addToCart = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id
    const { productId, quantity } = req.body

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Chưa đăng nhập hoặc token không hợp lệ'
      })
    }

    const cart = await cartService.addToCart(
      userId,
      productId,
      quantity || 1
    )

    return res.status(200).json({
      success: true,
      message: 'Thêm vào giỏ hàng thành công',
      data: cart
    })
  } catch (err) {
    console.error('ADD CART ERROR:', err)
    return res.status(400).json({
      success: false,
      message: 'Lỗi khi thêm sản phẩm vào giỏ hàng',
      error: err.message
    })
  }
}

exports.getCart = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Chưa đăng nhập'
      })
    }

    const cart = await cartService.getCart(userId)

    return res.status(200).json({
      success: true,
      data: cart
    })
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy giỏ hàng',
      error: err.message
    })
  }
}

exports.updateCartItem = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id
    const { quantity } = req.body
    const { productId } = req.params

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Chưa đăng nhập'
      })
    }

    const cart = await cartService.updateCartItem(
      userId,
      productId,
      quantity
    )

    return res.status(200).json({
      success: true,
      message: 'Cập nhật giỏ hàng thành công',
      data: cart
    })
  } catch (err) {
    const status = err.message === 'ProductNotInCart' ? 404 : 400
    const message =
      err.message === 'ProductNotInCart'
        ? 'Sản phẩm không tồn tại trong giỏ hàng'
        : 'Lỗi khi cập nhật giỏ hàng'

    return res.status(status).json({
      success: false,
      message,
      error: err.message
    })
  }
};

exports.removeGiftBox = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id
    const { giftBoxId } = req.params

    const cart = await cartService.removeGiftBox(userId, giftBoxId)

    return res.status(200).json({
      success: true,
      data: cart
    })
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    })
  }
};

exports.removeCartItem = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id
    const { productId } = req.params

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Chưa đăng nhập'
      })
    }

    const cart = await cartService.removeCartItem(userId, productId)

    return res.status(200).json({
      success: true,
      message: 'Xóa sản phẩm khỏi giỏ hàng thành công',
      data: cart
    })
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi khi xóa sản phẩm khỏi giỏ hàng',
      error: err.message
    })
  }
}

exports.clearCart = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Chưa đăng nhập'
      })
    }

    const cart = await cartService.clearCart(userId)

    return res.status(200).json({
      success: true,
      message: 'Đã xóa toàn bộ giỏ hàng',
      data: cart
    })
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi khi xóa giỏ hàng',
      error: err.message
    })
  }
}
