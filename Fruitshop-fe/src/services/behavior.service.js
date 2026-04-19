import api from './api'

export default {
  async track({ userId, productId, action }) {
    if (!userId) return;
    await api.post('/behaviors/track', { userId, productId, action });
  }
};
