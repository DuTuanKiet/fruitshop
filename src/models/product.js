const mongoose = require('mongoose');

// Tạo kiểu dữ liệu trong sản phẩm
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String },
  badge: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
