const Product = require('../models/product');
const Category = require('../models/category');
const behaviorService = require('./behaviorService')

/* ================= HELPER ================= */

const cleanProduct = (product) => ({
  id: product._id,
  name: product.name,
  category: product.category,
  images: product.images,

  originalPrice: product.originalPrice,
  price: product.price,
  discountPrice: product.discountPrice,

  stock: product.stock,
  shortDescription: product.shortDescription,
  description: product.description,

  createdAt: product.createdAt,
  updatedAt: product.updatedAt
});

/* ================= SERVICE ================= */

exports.createProduct = async (data) => {
  console.log('DATA RECEIVED IN SERVICE:', data)

  const {
    name,
    category,
    images,
    originalPrice,
    price,
    discountPrice,
    stock,
    attributes
  } = data

  const o = Number(originalPrice)
  const p = Number(price)
  const d = discountPrice != null ? Number(discountPrice) : null

  if (!name || !category || !images || !images.length || o == null || p == null || stock == null) {
    console.error('MissingProductData:', { name, category, images, originalPrice, price, stock })
    throw new Error('MissingProductData')
  }

  // Giá bán phải >= giá vốn
  if (p < o) {
    console.error('InvalidPriceLogic:', { price: p, originalPrice: o })
    throw new Error('InvalidPriceLogic')
  }

  // Nếu có giá khuyến mãi
  if (d != null) {
    if (d >= p) {
      console.error('InvalidDiscountPrice:', { discountPrice: d, price: p })
      throw new Error('InvalidDiscountPrice')
    }

    if (d < o) {
      console.warn('DiscountCausesLoss:', { discountPrice: d, originalPrice: o })
      // ❗ KHÔNG throw — chỉ cảnh báo
    }
  }

  const cat = await Category.findById(category)
  if (!cat || cat.type !== 'product') {
    console.error('InvalidCategory:', category)
    throw new Error('InvalidCategory')
  }

  const product = await Product.create({
    ...data,
    originalPrice: o,
    price: p,
    discountPrice: d,
    attributes: attributes || {}
  })

  return cleanProduct(product)
}

exports.getProducts = async (filters = {}) => {
  try {
    const {
      keyword,
      status,
      sort,
      categoryId,
      priceCategoryId,
      minPrice,
      maxPrice,
      search // fallback nếu FE cũ còn dùng
    } = filters

    const query = {}

    /* 🔍 Tìm theo tên */
    const searchText = keyword || search
    if (searchText && searchText.trim()) {
      query.name = { $regex: searchText.trim(), $options: 'i' }
    }

    /* 🟢 Trạng thái */
    if (status === 'active') query.isActive = true
    if (status === 'inactive') query.isActive = false

    /* 🏷️ Filter theo category sản phẩm (multiple) */
    if (filters.categories) {
    const ids = filters.categories.split(',')

      query.category = { $in: ids }
    }

    /* Backward compatible nếu còn dùng categoryId */
    if (filters.categoryId) {
      query.category = filters.categoryId
    }

    /* 💰 Filter theo khoảng giá trực tiếp */
    if (minPrice || maxPrice) {
      query.price = {}
      if (minPrice) query.price.$gte = Number(minPrice)
      if (maxPrice) query.price.$lte = Number(maxPrice)
    }

    /* 💵 Filter theo price category */
    if (priceCategoryId) {
      const priceCategory = await Category.findById(priceCategoryId)
      if (priceCategory && priceCategory.type === 'price') {
        query.price = {}
        if (priceCategory.minPrice !== undefined) {
          query.price.$gte = priceCategory.minPrice
        }
        if (priceCategory.maxPrice !== undefined) {
          query.price.$lte = priceCategory.maxPrice
        }
      }
    }

    /* 📊 Sắp xếp */
    let sortOption = { createdAt: -1 } // mặc định mới nhất
    if (sort === 'price_asc') sortOption = { price: 1 }
    if (sort === 'price_desc') sortOption = { price: -1 }
    if (sort === 'newest') sortOption = { createdAt: -1 }

    const products = await Product.find(query)
      .populate('category')
      .sort(sortOption)

    return products.map(p => ({
      _id: p._id,
      name: p.name,
      category: p.category,
      images: p.images,
      originalPrice: p.originalPrice,
      price: p.price,
      discountPrice: p.discountPrice,
      stock: p.stock,
      shortDescription: p.shortDescription,
      description: p.description,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt
    }))
  } catch (err) {
    console.error('SERVICE getProducts error:', err)
    throw err
  }
}

exports.getProductById = async (id, userId = null) => {
  const product = await Product.findById(id).populate('category')
  if (!product) {
    throw new Error('ProductNotFound')
  }

  // 🔥 GHI NHẬN HÀNH VI XEM SẢN PHẨM
  if (userId) {
    await behaviorService.track({
      userId,
      productId: product._id,
      action: 'view'
    })
  }

  return cleanProduct(product)
}

exports.updateProduct = async (id, data) => {
  const updated = await Product.findByIdAndUpdate(
    id,
    data,
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw new Error('ProductNotFound');
  }

  return cleanProduct(updated);
};

exports.deleteProduct = async (id) => {
  const deleted = await Product.findByIdAndDelete(id);
  if (!deleted) {
    throw new Error('ProductNotFound');
  }
};
