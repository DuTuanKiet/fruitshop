const Order = require('../models/order');
const Review = require('../models/review');
const Product = require('../models/product');

const updateProductRating = async (productId) => {
  const stats = await Review.aggregate([
    { $match: { productId } },
    {
      $group: {
        _id: '$productId',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 }
      }
    }
  ]);

  if (stats.length) {
    await Product.findByIdAndUpdate(productId, {
      rating: stats[0].avgRating,
      reviewCount: stats[0].count
    });
  }
};

exports.createReviewFromOrder = async (
  userId,
  orderId,
  productId,
  rating,
  comment
) => {
  const order = await Order.findById(orderId);

  if (!order) throw new Error('OrderNotFound');
  if (order.userId.toString() !== userId) throw new Error('Forbidden');
  if (order.status !== 'completed') throw new Error('OrderNotCompleted');

  const item = order.items.find(
    i => i.productId.toString() === productId
  );

  if (!item) throw new Error('ProductNotInOrder');
  if (item.isReviewed) throw new Error('AlreadyReviewed');

  const review = await Review.create({
    userId,
    orderId,
    productId,
    rating,
    comment
  });

  item.isReviewed = true;
  await order.save();

  await updateProductRating(productId);
  return review;
};

exports.getReviewsByProduct = async (productId) => {
  return Review.find({ productId })
    .populate('userId', 'name')
    .sort({ createdAt: -1 });
};
