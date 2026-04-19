import api from './api';

export const cartService = {
  async getCart() {
    const res = await api.get('/cart/get');
    return res.data.data;
  },

  async addToCart(productId, quantity = 1) {
    const res = await api.post('/cart/add', { productId, quantity });
    return res.data.data;
  },

  async updateCartItem(productId, quantity) {

    // đảm bảo productId luôn là string
    const id =
      typeof productId === 'object'
        ? productId._id || productId.id
        : productId;

    const res = await api.put(`/cart/update/${id}`, {
      quantity
    });

    return res.data.data;
  },

  async removeCartItem(productId) {

    const id =
      typeof productId === 'object'
        ? productId._id || productId.id
        : productId;

    const res = await api.delete(`/cart/remove/${id}`);

    return res.data.data;
  },

  async removeGiftBox(giftBoxId) {
    const res = await api.delete(`/cart/giftbox/${giftBoxId}`);
    return res.data.data;
  },

  async clearCart() {
    const res = await api.delete('/cart/clear');
    return res.data.data;
  }
};