const Feedback = require('../models/feedback')

/* CREATE (User gửi liên hệ) */
exports.create = async (data) => {
  return await Feedback.create(data)
}

/* ADMIN: GET ALL */
exports.getAll = async () => {
  return await Feedback.find().sort({ createdAt: -1 })
}

/* GET BY ID */
exports.getById = async (id) => {
  const fb = await Feedback.findById(id)
  if (!fb) throw new Error('FeedbackNotFound')
  return fb
}

/* ADMIN REPLY */
exports.reply = async (id, replyText) => {
  const fb = await Feedback.findByIdAndUpdate(
    id,
    {
      reply: replyText,
      repliedAt: new Date(),
      status: 'replied'
    },
    { new: true }
  )

  if (!fb) throw new Error('FeedbackNotFound')
  return fb
}