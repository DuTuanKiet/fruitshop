const mongoose = require("mongoose")

const budgetSchema = new mongoose.Schema({
  level: { type: String, default: "Standard" }, // Tên mức giá
  min: { type: Number, required: true },        // Giá tối thiểu
  max: { type: Number, required: true }         // Giá tối đa
})

module.exports = mongoose.model("Budget", budgetSchema)