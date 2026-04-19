const express = require('express');
const router = express.Router();

const Behavior = require('../models/behavior');
const Product = require('../models/product');

const ACTION_WEIGHT = {
  view: 0.2,
  add_to_cart: 1,
  purchase: 2
};

router.post('/track', async (req, res) => {
  try {
    const { userId, productId, action } = req.body;

    if (!userId || !productId || !action) {
      return res.status(400).json({ message: 'Missing data' });
    }

    if (!ACTION_WEIGHT[action]) {
      return res.status(400).json({ message: 'Invalid action' });
    }

    const product = await Product.findById(productId).select('_id');
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await Behavior.create({
      userId,
      productId,
      action,
      weight: ACTION_WEIGHT[action]
    });

    res.status(201).json({ message: 'Behavior recorded' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
