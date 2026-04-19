const productService = require('../services/productService');
const Behavior = require('../models/behavior');

/* ============ ADMIN ============ */

exports.createProduct = async (req, res) => {
  try {
    const images = req.files?.map(file => `/uploads/products/${file.filename}`) || []

    // ✅ Parse attributes nếu là string
    let attributes = req.body.attributes
    if (typeof attributes === 'string') {
      try {
        attributes = JSON.parse(attributes)
      } catch {
        return res.status(400).json({ message: 'Thuộc tính AI không hợp lệ (JSON)' })
      }
    }

    const discountPercent = req.body.discountPrice
      ? Math.round(((req.body.price - req.body.discountPrice) / req.body.price) * 100)
      : 0

    const product = await productService.createProduct({
      ...req.body,
      attributes,
      images,
      discountPercent
    })

    res.status(201).json(product)
  } catch (err) {
    console.error('❌ CREATE PRODUCT ERROR:', err.message)

    let message = 'Tạo sản phẩm thất bại'

    if (err.message === 'InvalidPriceLogic') {
      message = 'Giá bán không được thấp hơn giá vốn'
    } else if (err.message === 'InvalidDiscountPrice') {
      message = 'Giá khuyến mãi phải thấp hơn giá bán'
    } else if (err.message === 'DiscountCausesLoss') {
      message = 'Giá khuyến mãi thấp hơn giá vốn — sản phẩm sẽ bị lỗ'
    } else if (err.message === 'MissingProductData') {
      message = 'Thiếu dữ liệu sản phẩm bắt buộc'
    } else if (err.message === 'InvalidCategory') {
      message = 'Danh mục không hợp lệ'
    }

    res.status(400).json({ message })
  }
}

/* ============ USER / ADMIN ============ */

exports.getAllProducts = async (req, res) => {
  try {
    const products = await productService.getProducts(req.query);
    res.status(200).json({
      products
    });
  } catch (err) {
    console.error('❌ Get products error:', err);
    res.status(500).json({
      error: 'Không thể lấy danh sách sản phẩm',
      details: err.message
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id)

    /* ================== GHI NHẬN HÀNH VI ================== */
    if (req.user?.id) {
      await Behavior.create({
        userId: req.user.id,
        productId: product.id || product._id,
        action: 'view'
      })
    }
    /* ====================================================== */

    res.status(200).json({
      message: 'Chi tiết sản phẩm',
      product
    })
  } catch (err) {
    if (err.message === 'ProductNotFound') {
      res.status(404).json({ error: 'Không tìm thấy sản phẩm' })
    } else {
      console.error(err)
      res.status(500).json({ error: 'Lỗi khi lấy sản phẩm' })
    }
  }
}

/* ============ ADMIN ============ */

exports.updateProduct = async (req, res) => {
  try {
    const data = { ...req.body };

    // Parse attributes nếu là string
    if (typeof data.attributes === 'string') {
      data.attributes = JSON.parse(data.attributes);
    }

    // Parse existingImages nếu có
    let existingImages = [];
    if (data.existingImages) {
      if (typeof data.existingImages === 'string') {
        try {
          existingImages = JSON.parse(data.existingImages);
        } catch {
          existingImages = [data.existingImages];
        }
      } else if (Array.isArray(data.existingImages)) {
        existingImages = data.existingImages;
      }
    }

    // Ảnh mới upload
    const newImages = req.files?.map(file => `/uploads/products/${file.filename}`) || [];

    // Nếu có ảnh mới hoặc existingImages → cập nhật ảnh
    if (newImages.length || existingImages.length) {
      data.images = [...existingImages, ...newImages];
    }

    const product = await productService.updateProduct(req.params.id, data);
    res.json({ message: 'Cập nhật sản phẩm thành công', data: product });
  } catch (err) {
    console.error('❌ Update product error:', err);
    res.status(400).json({ message: err.message || 'Cập nhật sản phẩm thất bại' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await productService.deleteProduct(req.params.id);
    res.status(200).json({
      message: 'Xóa sản phẩm thành công'
    });
  } catch (err) {
    if (err.message === 'ProductNotFound') {
      res.status(404).json({ error: 'Không có sản phẩm để xóa' });
    } else {
      res.status(500).json({ error: 'Xóa sản phẩm thất bại' });
    }
  }
};

exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Không có file được upload' })
    }

    return res.status(200).json({
      imageUrl: `/uploads/products/${req.file.filename}`
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Upload ảnh thất bại' })
  }
}
