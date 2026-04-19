const mongoose = require("mongoose")

const UserPreferenceSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    index: true
  },

  categories: [{
    category: String,
    score: Number
  }],

  brands: [{
    brand: String,
    score: Number
  }],

  priceRange: {
    min: Number,
    max: Number
  },

  lastUpdated: {
    type: Date,
    default: Date.now
  }

})

module.exports = mongoose.model("UserPreference", UserPreferenceSchema)