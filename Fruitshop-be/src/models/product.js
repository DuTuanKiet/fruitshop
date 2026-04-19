const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },

  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },

  images: [{ type: String, required: true }],

  originalPrice: { type: Number, required: true },
  price: { type: Number, required: true },
  discountPrice: { type: Number },

  discountPercent: { type: Number, default: 0 },

  stock: { type: Number, required: true, min: 0 },

  shortDescription: { type: String },
  description: { type: String },

  attributes: {
    type: Map,
    of: Number,
    default: {}
  },

  popularityScore: { type: Number, default: 0 },

  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
