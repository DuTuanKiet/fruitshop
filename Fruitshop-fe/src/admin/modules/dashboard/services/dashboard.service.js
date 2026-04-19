const dashboardService = {
  async getOverview() {
    const res = await fetch('http://localhost:5000/api/admin/dashboard/overview', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json',
      },
    })

    if (!res.ok) {
      throw new Error('Không thể tải dữ liệu dashboard')
    }

    return res.json()
  },
}

export default dashboardService
