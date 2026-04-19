const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authOptional = require('../middlewares/authOptional')

const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const upload = require('../middlewares/uploadProductImage');

// public
router.get('/', productController.getAllProducts);
router.get(
  '/:id',
  authOptional,
  productController.getProductById
);

// admin
router.post(
  '/',
  auth,
  role('admin'),
  upload.array('images', 5), // ⬅️ TỐI ĐA 5 ẢNH
  productController.createProduct
);

router.put(
  '/:id',
  auth,
  role('admin'),
  upload.array('images', 5),
  productController.updateProduct
);

router.delete('/:id', auth, role('admin'), productController.deleteProduct);

module.exports = router;
