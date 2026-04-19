const express = require("express")
const router = express.Router()

const auth = require("../middlewares/auth")
const role = require("../middlewares/role")

const analyticsController = require("../controllers/analyticsController")

router.get(
  "/analytics/dashboard",
  auth,
  role("admin"),
  analyticsController.getDashboard
)

module.exports = router