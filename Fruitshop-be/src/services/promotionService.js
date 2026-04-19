const Promotion = require('../models/Promotion');

/* ================= CREATE ================= */
exports.create = async (data, file) => {
  const {
    title,
    excerpt,
    content,
    status,
    publishedAt,
    isFeatured
  } = data;

  const image = file
    ? `/uploads/products/${file.filename}`
    : null;

  if (!title || !excerpt || !image) {
    throw new Error('MissingPromotionData');
  }

  return await Promotion.create({
    title,
    excerpt,
    content: content || '',
    image,
    status: status || 'published',
    publishedAt: publishedAt || Date.now(),
    isFeatured: isFeatured === 'true'
  });
};

/* ================= GET ALL ================= */
exports.getAll = async (query) => {
  const {
    keyword = '',
    status,
    skip = 0,
    limit = 10
  } = query;

  const filter = {};

  if (keyword) {
    filter.title = { $regex: keyword, $options: 'i' };
  }

  if (status) {
    filter.status = status;
  }

  const totalItems = await Promotion.countDocuments(filter);

  const data = await Promotion.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  return { data, totalItems };
};

/* ================= GET BY ID ================= */
exports.getById = async (id) => {
  const promo = await Promotion.findById(id);
  if (!promo) throw new Error('PromotionNotFound');
  return promo;
};

/* ================= UPDATE ================= */
exports.update = async (id, data, file) => {
  const updateData = { ...data };

  if (file) {
    updateData.image = `/uploads/products/${file.filename}`;
  }

  const promo = await Promotion.findByIdAndUpdate(id, updateData, { new: true });

  if (!promo) throw new Error('PromotionNotFound');
  return promo;
};

/* ================= DELETE ================= */
exports.remove = async (id) => {
  const promo = await Promotion.findByIdAndDelete(id);
  if (!promo) throw new Error('PromotionNotFound');
};
