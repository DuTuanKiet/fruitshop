const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth')
const role = require('../middlewares/role')

const dashboardController = require('../controllers/dashboardController')

router.get(
  '/admin/dashboard/overview',
  auth,
  role('admin'),
  dashboardController.getOverview
)

module.exports = router