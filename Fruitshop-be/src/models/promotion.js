// src/models/Promotion.js
const mongoose = require('mongoose');

const promotionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  excerpt: { type: String, required: true },
  content: { type: String },
  image: { type: String, required: true },
  publishedAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['draft', 'published'], default: 'published' },
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Promotion', promotionSchema);
