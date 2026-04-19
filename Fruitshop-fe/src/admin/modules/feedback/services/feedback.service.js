import api from '@/services/api'

export default {
  async getAll() {
    const res = await api.get('/feedback')
    return res.data
  },

  async getById(id) {
    const res = await api.get(`/feedback/${id}`)
    return res.data
  },

  async reply(id, reply) {
    const res = await api.put(`/feedback/${id}/reply`, { reply })
    return res.data
  }
}