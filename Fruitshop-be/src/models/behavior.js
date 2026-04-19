const mongoose = require('mongoose')

const behaviorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  action: {
    type: String,
    enum: [
      'view',
      'add_to_cart',
      'purchase',
      'ignore',
      'search',
      'recommend_view',
      'recommend_click'
    ],
    required: true
  }
}, { timestamps: true })

module.exports = mongoose.model('Behavior', behaviorSchema)