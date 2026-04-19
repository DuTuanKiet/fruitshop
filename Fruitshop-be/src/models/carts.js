const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },

    // 🟢 sản phẩm thường
    products: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true
        },
        quantity: {
          type: Number,
          default: 1,
          min: 1
        }
      }
    ],
    
    giftBoxes: [
  {
    _id: {
      type: mongoose.Schema.Types.ObjectId,
      default: () => new mongoose.Types.ObjectId()
    }, // 🔥 ADD THIS

    box: {
      _id: mongoose.Schema.Types.ObjectId,
      name: String,
      price: Number
    },

    items: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
      }
    ],

    total: Number,

    quantity: {
      type: Number,
      default: 1
    }
  }
]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cart', cartSchema);