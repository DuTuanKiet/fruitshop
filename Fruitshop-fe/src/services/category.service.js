import api from './api';

export default {
  /* ================= GET ================= */

  getAllCategories(type = null) {
    return api.get('/categories', {
      params: type ? { type } : {}
    }).then(res => res.data);
  },

  getCategoryById(id) {
    return api.get(`/categories/${id}`).then(res => res.data);
  },

  /* ================= CREATE ================= */

  createCategory(data) {
    return api.post('/categories', data).then(res => res.data);
  },

  /* ================= UPDATE ================= */

  updateCategory(id, data) {
    return api.put(`/categories/${id}`, data).then(res => res.data);
  },

  /* ================= DELETE ================= */

  deleteCategory(id) {
    return api.delete(`/categories/${id}`).then(res => res.data);
  }
};
