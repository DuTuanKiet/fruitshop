import api from '@/services/api'

const analyticsService = {

  async getDashboard(range = 30) {

    const { data } = await api.get("/analytics/dashboard", {
      params: { range }
    })

    return data
  }

}

export default analyticsService