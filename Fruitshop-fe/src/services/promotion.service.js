import api from './api'

export default {
  // Lấy tất cả chương trình khuyến mãi (có thể lọc, phân trang)
  async getAll(filters = {}) {
    const res = await api.get('/promotions', { params: filters });
    return res.data;
  },

  // Lấy chi tiết 1 chương trình khuyến mãi theo ID
  async getById(id) {
    const res = await api.get(`/promotions/${id}`);
    return res.data;
  },

  // Admin: tạo khuyến mãi mới
  async create(data) {
    const res = await api.post('/promotions', data);
    return res.data;
  },

  // Admin: cập nhật khuyến mãi
  async update(id, data) {
    const res = await api.put(`/promotions/${id}`, data);
    return res.data;
  },

  // Admin: xóa khuyến mãi
  async remove(id) {
    const res = await api.delete(`/promotions/${id}`);
    return res.data;
  }
};
