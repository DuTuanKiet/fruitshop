import api from '@/services/api';

export default {
  async getAll(params) {
    const res = await api.get('/promotions', { params });
    return res.data;
  },

  async getById(id) {
    const res = await api.get(`/promotions/${id}`);
    return res.data;
  },

  async create(data) {
    const res = await api.post('/promotions', data);
    return res.data;
  },

  async update(id, data) {
    const res = await api.put(`/promotions/${id}`, data);
    return res.data;
  },

  async remove(id) {
    const res = await api.delete(`/promotions/${id}`);
    return res.data;
  }
};
