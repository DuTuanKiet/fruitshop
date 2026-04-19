import api from '@/services/api'

export default {

  async getAll(params = {}) {
    const res = await api.get('/orders', { params })
    return res.data
  },

  async getById(id) {
    const res = await api.get(`/orders/${id}`)
    return res.data
  },

  async updateStatus(id, status) {
    const res = await api.put(`/orders/${id}/status`, { status })
    return res.data
  }

}