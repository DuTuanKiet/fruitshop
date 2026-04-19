const BASE_URL = 'http://localhost:5000/api/users/admin/users'

const userService = {
  async getAll() {
    const res = await fetch(BASE_URL, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json',
      },
    })

    if (!res.ok) {
      throw new Error('Không thể tải danh sách người dùng')
    }

    const data = await res.json()
    return data.users
  },

  async getById(id) {
    const res = await fetch(`${BASE_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json',
      },
    })

    if (!res.ok) {
      throw new Error('Không thể tải thông tin người dùng')
    }

    const data = await res.json()
    return data.user
  },

  async toggleStatus(id) {
    const res = await fetch(`${BASE_URL}/${id}/toggle-status`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json',
      },
    })

    if (!res.ok) {
      throw new Error('Không thể thay đổi trạng thái người dùng')
    }

    return res.json()
  },

  async updateRole(id, role) {
    const res = await fetch(`${BASE_URL}/${id}/role`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ role }),
    })

    if (!res.ok) {
      throw new Error('Không thể cập nhật vai trò người dùng')
    }

    return res.json()
  }
}

export default userService
