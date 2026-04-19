const express = require('express')
const router = express.Router()

const feedbackController = require('../controllers/feedbackController')
const auth = require('../middlewares/auth')
const role = require('../middlewares/role')

/* PUBLIC */
router.post('/', feedbackController.createFeedback)

/* ADMIN */
router.get('/', auth, role('admin'), feedbackController.getAllFeedback)
router.get('/:id', auth, role('admin'), feedbackController.getFeedbackById)
router.put('/:id/reply', auth, role('admin'), feedbackController.replyFeedback)

module.exports = router