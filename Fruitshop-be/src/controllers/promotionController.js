// src/controllers/promotionController.js
const promotionService = require('../services/promotionService');

/* ============ USER / ADMIN ============ */
exports.getAllPromotions = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1)
    const limit = Math.max(parseInt(req.query.limit) || 10, 1)
    const skip = (page - 1) * limit

    const { data, totalItems } = await promotionService.getAll({
      ...req.query,
      skip,
      limit
    })

    return res.status(200).json({
      data,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
      currentPage: page
    })

  } catch (err) {
    console.error('getAllPromotions error:', err)
    return res.status(500).json({
      message: 'Không thể lấy danh sách khuyến mãi'
    })
  }
}

exports.getPromotionById = async (req, res) => {
  try {
    const promo = await promotionService.getById(req.params.id);
    res.status(200).json(promo);
  } catch (err) {
    if (err.message === 'PromotionNotFound') {
      res.status(404).json({ error: 'Không tìm thấy khuyến mãi' });
    } else {
      res.status(500).json({ error: 'Lỗi khi lấy khuyến mãi' });
    }
  }
};

/* ============ ADMIN ============ */
exports.createPromotion = async (req, res) => {
  try {
    const promo = await promotionService.create(req.body, req.file);

    res.status(201).json({
      message: 'Tạo khuyến mãi thành công',
      promo
    });

  } catch (err) {
    if (err.message === 'MissingPromotionData') {
      res.status(400).json({ error: 'Thiếu dữ liệu khuyến mãi' });
    } else {
      res.status(400).json({
        error: 'Tạo khuyến mãi thất bại',
        details: err.message
      });
    }
  }
};

exports.updatePromotion = async (req, res) => {
  try {
    const promo = await promotionService.update(
      req.params.id,
      req.body,
      req.file
    );

    res.status(200).json({
      message: 'Cập nhật thành công',
      promo
    });

  } catch (err) {
    if (err.message === 'PromotionNotFound') {
      res.status(404).json({ error: 'Không tìm thấy khuyến mãi' });
    } else {
      res.status(400).json({
        error: 'Cập nhật thất bại',
        details: err.message
      });
    }
  }
};

exports.deletePromotion = async (req, res) => {
  try {
    await promotionService.remove(req.params.id);
    res.status(200).json({ message: 'Xóa khuyến mãi thành công' });
  } catch (err) {
    if (err.message === 'PromotionNotFound') {
      res.status(404).json({ error: 'Không có khuyến mãi để xóa' });
    } else {
      res.status(500).json({ error: 'Xóa khuyến mãi thất bại' });
    }
  }
};
