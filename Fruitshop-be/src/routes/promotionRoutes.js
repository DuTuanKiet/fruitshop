const express = require('express');
const router = express.Router();
const promotionController = require('../controllers/promotionController');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const uploadProductImage = require('../middlewares/uploadProductImage'); 

/* USER / ADMIN */
router.get('/', promotionController.getAllPromotions);
router.get('/:id', promotionController.getPromotionById);

/* ADMIN */
router.post('/', auth, role('admin'), uploadProductImage.single('image'), promotionController.createPromotion );
router.put( '/:id', auth, role('admin'), uploadProductImage.single('image'), promotionController.updatePromotion );
router.delete('/:id', auth, role('admin'), promotionController.deletePromotion);

module.exports = router;
