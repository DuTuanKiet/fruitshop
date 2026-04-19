const feedbackService = require('../services/feedbackService')

/* PUBLIC SEND */
exports.createFeedback = async (req, res) => {
  try {
    const fb = await feedbackService.create(req.body)
    res.status(201).json({ message: 'Gửi thành công', fb })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}

/* ADMIN GET ALL */
exports.getAllFeedback = async (req, res) => {
  try {
    const data = await feedbackService.getAll()
    res.json(data)
  } catch {
    res.status(500).json({ error: 'Lỗi server' })
  }
}

exports.getFeedbackById = async (req, res) => {
  try {
    const data = await feedbackService.getById(req.params.id)
    res.json(data)
  } catch {
    res.status(404).json({ error: 'Không tìm thấy' })
  }
}

exports.replyFeedback = async (req, res) => {
  try {
    const data = await feedbackService.reply(req.params.id, req.body.reply)
    res.json({ message: 'Đã gửi phản hồi', data })
  } catch {
    res.status(404).json({ error: 'Không tìm thấy' })
  }
}