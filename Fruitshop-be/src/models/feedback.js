const mongoose = require('mongoose')

const feedbackSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String },
  message: { type: String, required: true },

  reply: { type: String },          // admin trả lời
  repliedAt: { type: Date },

  status: {
    type: String,
    enum: ['pending', 'replied'],
    default: 'pending'
  }

}, { timestamps: true })

module.exports = mongoose.model('Feedback', feedbackSchema)