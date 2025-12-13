const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    userId: {type: String, riquire: true},
    products: [
        {
        productId: {type: mongoose.Schema.Types.ObjectId, ref: 'Product'},
        quantity: {type: Number, default: 1}
        }
    ],
}, {timestamp: true});

module.exports = mongoose.model('Cart', cartSchema);