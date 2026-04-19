import api from './api'

export default {

  async getRecommendations({
    userId,
    query = null,
    page = 1,
    limit = 10
  } = {}) {

    const res = await api.post('/recommendation', {
      userId,
      query,
      page,
      limit
    })

    return res.data

  }

}