const router = require("express").Router()
const controller = require("../controllers/giftboxController")
const upload = require("../middlewares/uploadGiftBox")
const auth = require("../middlewares/auth")

/* ================= BOX ================= */
router.get("/boxes", auth, controller.getBoxes)
router.post("/boxes", upload.array("images", 5), controller.createBox)
router.put("/boxes/:id", upload.array("images", 5), controller.updateBox)
router.delete("/boxes/:id", controller.deleteBox)

/* ================= CATEGORY ================= */
router.get("/categories", auth, controller.getCategories)

/* ================= PRODUCTS ================= */
router.get("/products", auth, controller.getProducts)

/* ================= BUDGET ================= */
router.get("/budgets", auth, controller.getBudgets)
router.post("/budgets", auth, controller.createBudget)
router.delete("/budgets/:id", auth, controller.deleteBudget)

/* ================= BUILD ================= */
router.post("/build", auth, controller.build)

/* ================= CART ================= */
router.post("/add-to-cart", auth, controller.addToCart)

/* ================= GIFTBOX (ĐỂ CUỐI CÙNG) ================= */
router.get("/:id", auth, controller.getGiftBoxById)
router.put("/:id", auth, controller.updateGiftBox)

module.exports = router