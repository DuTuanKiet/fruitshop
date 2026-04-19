const mongoose = require("mongoose")

const boxSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  images: [String],
  isActive: { type: Boolean, default: true }
}, { timestamps: true })

module.exports = mongoose.model("Box", boxSchema)