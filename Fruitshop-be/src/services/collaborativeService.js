const Behavior = require("../models/behavior")

module.exports = {
  getScores: async function(userId) {
    // 1. Tìm các sản phẩm người dùng hiện tại đã mua
    const userPurchases = await Behavior.find({
      userId,
      action: "purchase"
    }).distinct("productId");

    if (userPurchases.length === 0) return {};

    // 2. Tìm các người dùng khác cũng mua những sản phẩm đó (Đồng mua)
    const otherUsers = await Behavior.find({
      productId: { $in: userPurchases },
      userId: { $ne: userId },
      action: "purchase"
    }).distinct("userId");

    // 3. Tìm các sản phẩm khác mà những người dùng đó đã mua
    const recommendedBehaviors = await Behavior.find({
      userId: { $in: otherUsers },
      productId: { $not: { $in: userPurchases } },
      action: "purchase"
    }).select('productId');

    // 4. Tính toán tần suất xuất hiện (điểm gợi ý cộng tác)
    const scores = {};
    recommendedBehaviors.forEach(b => {
      const id = b.productId.toString();
      scores[id] = (scores[id] || 0) + 1;
    });

    return scores;
  }
}