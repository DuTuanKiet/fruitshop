import api from '@/services/api'

export default {
  async get() {
    const res = await api.get('/store-settings')
    return res.data
  },

  async update(data) {
    const res = await api.put('/store-settings', data)
    return res.data
  }
}