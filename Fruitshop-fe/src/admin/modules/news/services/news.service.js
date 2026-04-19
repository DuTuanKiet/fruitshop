import api from '@/services/api'

export default {
  async getAll(params) {
    const res = await api.get('/news', { params })
    return res.data
  },

  async getById(id) {
    const res = await api.get(`/news/${id}`)
    return res.data
  },

  async create(data) {
    const res = await api.post('/news', data)
    return res.data
  },

  async update(id, data) {
    const res = await api.put(`/news/${id}`, data)
    return res.data
  },

  async remove(id) {
    const res = await api.delete(`/news/${id}`)
    return res.data
  }
}
