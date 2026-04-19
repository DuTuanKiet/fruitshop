const express = require('express')
const router = express.Router()

const auth = require('../middlewares/auth')
const role = require('../middlewares/role')
const uploadProductImage = require('../middlewares/uploadProductImage')
const productController = require('../controllers/productController')

// Kiểm tra an toàn (debug nếu cần)
// console.log({ auth, role, uploadProductImage, uploadImage: productController.uploadImage })

router.post(
  '/',
  auth,
  role('admin'),
  uploadProductImage.single('image'),
  productController.uploadImage
)

module.exports = router
