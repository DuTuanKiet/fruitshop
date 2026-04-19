const Behavior = require("../models/behavior");
const preferenceService = require("./preferenceService");
const BehaviorScore = require("../config/behaviorScore");

exports.track = async ({ userId, productId, action }) => {
  if (!productId) return;

  const score = BehaviorScore[action] || 1;

  // 1. Lưu hành vi để tính Popularity và Collaborative
  const behavior = await Behavior.findOneAndUpdate(
    { userId, productId, action }, 
    { 
      $inc: { score: score }, 
      $set: { updatedAt: new Date() } 
    },
    { upsert: true, new: true }
  );

  // 2. Đồng bộ sang UserPreference để Engine Ranking sử dụng
  if (userId) {
    await preferenceService.updatePreference(userId, productId, action);
  }

  return behavior;
};