const reviewService = require('../services/reviewService');

exports.createReview = async (req, res) => {
  try {
    const review = await reviewService.createReviewFromOrder(
      req.user.id,
      req.params.orderId,
      req.params.productId,
      req.body.rating,
      req.body.comment
    );

    res.status(201).json({
      message: 'Đánh giá thành công',
      review
    });
  } catch (err) {
    const map = {
      OrderNotFound: 'Không tìm thấy đơn hàng',
      Forbidden: 'Không có quyền',
      OrderNotCompleted: 'Đơn hàng chưa hoàn tất',
      ProductNotInOrder: 'Sản phẩm không thuộc đơn hàng',
      AlreadyReviewed: 'Sản phẩm đã được đánh giá'
    };

    res.status(400).json({ error: map[err.message] || err.message });
  }
};

exports.getReviewsByProduct = async (req, res) => {
  const reviews = await reviewService.getReviewsByProduct(
    req.params.productId
  );
  res.json(reviews);
};
