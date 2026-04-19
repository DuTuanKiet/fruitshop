const mongoose = require('mongoose')

const storeSettingSchema = new mongoose.Schema({
  storeName: {
    type: String,
    required: true,
    default: 'Fruit Shop'
  },

  logo: {
    type: String,
    default: ''
  },

  contactEmail: {
    type: String,
    required: true
  },

  hotline: {
    type: String,
    default: ''
  },

  address: {
    type: String,
    default: ''
  },

  shippingFee: {
    type: Number,
    default: 0
  },

  freeShippingThreshold: {
    type: Number,
    default: 0
  },

  maintenanceMode: {
    type: Boolean,
    default: false
  },

  maintenanceMessage: {
    type: String,
    default: 'Hệ thống đang bảo trì. Vui lòng quay lại sau.'
  }

}, { timestamps: true })

module.exports = mongoose.model('StoreSetting', storeSettingSchema)