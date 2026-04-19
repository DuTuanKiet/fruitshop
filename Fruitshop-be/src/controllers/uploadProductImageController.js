const productService = require('../services/product.service');

exports.create = async (req, res) => {
  try {
    const data = {
      ...req.body,
      image: req.file
        ? `/uploads/products/${req.file.filename}`
        : null,
      originalPrice: Number(req.body.originalPrice),
      price: Number(req.body.price),
      discountPrice: req.body.discountPrice
        ? Number(req.body.discountPrice)
        : undefined,
      stock: Number(req.body.stock),
      attributes: req.body.attributes
        ? JSON.parse(req.body.attributes)
        : {}
    };

    const product = await productService.createProduct(data);

    res.status(201).json({
      message: 'Product created successfully',
      data: product
    });
  } catch (err) {
    console.error('Create product error:', err);
    res.status(400).json({
      message: err.message || 'Create product failed'
    });
  }
};
