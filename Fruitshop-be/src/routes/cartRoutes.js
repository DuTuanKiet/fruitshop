const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const auth = require('../middlewares/auth');

// User cart routes
router.get('/get', auth, cartController.getCart);
router.post('/add', auth, cartController.addToCart);
router.put('/update/:productId', auth, cartController.updateCartItem);
router.delete('/remove/:productId', auth, cartController.removeCartItem);
router.delete('/giftbox/:giftBoxId', auth, cartController.removeGiftBox);
router.delete('/clear', auth, cartController.clearCart);

module.exports = router;
