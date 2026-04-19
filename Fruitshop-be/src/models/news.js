const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },

  thumbnail: { type: String, required: true }, // ảnh upload

  sourceUrl: { type: String, required: true }, // link bài báo ngoài

  publishedAt: { type: Date, default: Date.now },

  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'published'
  }

}, { timestamps: true });

module.exports = mongoose.model('News', newsSchema);
