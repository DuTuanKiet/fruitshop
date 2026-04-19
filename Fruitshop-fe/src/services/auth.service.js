import api from './api'

export default {
  async login(credentials) {
    const res = await api.post('/auth/login', credentials)
    const { token, user } = res.data

    // Lưu 1 lần duy nhất tại đây
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))

    return res.data
  },

  async register(data) {
    return api.post('/auth/register', data).then(res => res.data)
  },

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  getCurrentUser() {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  },

  getToken() {
    return localStorage.getItem('token')
  }
}
