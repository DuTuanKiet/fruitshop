import api from './api'

export default {
  async getMe() {
    const res = await api.get('/users/me')
    return res.data.user
  },

  async updateMe(data) {
    const res = await api.put('/users/me', data)
    return res.data.user
  },

  async changePassword(data) {
    const res = await api.put('/users/me/password', data)
    return res.data
  }
}
