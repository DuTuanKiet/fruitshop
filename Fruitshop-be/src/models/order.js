const mongoose = require("mongoose")

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    default: null
  },

  boxId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Box",
    default: null
  },

  boxName: String,

  name: String,
  image: String,
  price: Number,
  quantity: Number,

  isReviewed: {
    type: Boolean,
    default: false
  }
})

const customerSchema = new mongoose.Schema({
  fullName: String,
  phone: String,
  email: String,

  addressDetail: String,
  ward: String,
  district: String,
  province: String,

  note: String
})

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    items: [orderItemSchema],

    customerInfo: customerSchema,

    paymentMethod: {
      type: String,
      enum: ["cod", "momo", "bank"],
      default: "cod"
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending"
    },

    shippingFee: {
      type: Number,
      default: 0
    },

    discount: {
      type: Number,
      default: 0
    },

    totalPrice: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      enum: [
        "pending",
        "processing",
        "shipping",
        "completed",
        "cancelled"
      ],
      default: "pending"
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model("Order", orderSchema)