const express = require("express")
const router = express.Router()

const orderController = require("../controllers/orderController")

const auth = require("../middlewares/auth")
const role = require("../middlewares/role")

/* USER */

router.post("/", auth, orderController.createOrder)

router.post("/buy-now", auth, orderController.buyNow)

router.get("/my-orders", auth, orderController.getMyOrders)

router.get("/:id", auth, orderController.getOrderById)

/* ADMIN */

router.get("/", auth, role("admin"), orderController.getAllOrders)

router.put("/:id/status",
  auth,
  role("admin"),
  orderController.updateOrderStatus
)

module.exports = router