const UserPreference = require("../models/userPreference");
const Product = require("../models/product");
const BehaviorScore = require("../config/behaviorScore");

async function updatePreference(userId, productId, action) {
  const weight = BehaviorScore[action] || 0;
  const product = await Product.findById(productId);
  if (!product) return;

  let pref = await UserPreference.findOne({ user: userId });
  if (!pref) {
    pref = new UserPreference({ user: userId, categories: [], brands: [] });
  }

  // Ép kiểu String để tìm kiếm chính xác trong mảng categories
  const catId = product.category.toString();
  const catItem = pref.categories.find(c => c.category === catId);
  if (catItem) catItem.score += weight;
  else pref.categories.push({ category: catId, score: weight });

  // Tương tự cho Brand
  if (product.brand) {
    const brandItem = pref.brands.find(b => b.brand === product.brand);
    if (brandItem) brandItem.score += weight;
    else pref.brands.push({ brand: product.brand, score: weight });
  }

  pref.lastUpdated = new Date();
  await pref.save();
}

module.exports = { updatePreference };