import api from './api'

const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000'

/* ================= HELPERS ================= */
function resolveImage(path) {
  if (!path) return null
  if (path.startsWith('http')) return path
  return `${IMAGE_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`
}

/* ================= MAPPER ================= */
function mapNews(item) {
  return {
    _id: item._id,
    title: item.title,
    image: item.thumbnail ? resolveImage(item.thumbnail) : null,
    sourceUrl: item.sourceUrl,              // 🔥 link bài báo ngoài
    publishedAt: item.publishedAt,
    createdAt: item.createdAt
  }
}

/* ================= API ================= */
export default {
  async getAll({ page = 1, limit = 6 } = {}) {
    const res = await api.get('/news', {
      params: { page, limit, status: 'published' }
    })

    return {
      news: Array.isArray(res.data?.data)
        ? res.data.data.map(mapNews)
        : [],
      totalPages: res.data?.totalPages || 1,
      currentPage: res.data?.currentPage || page
    }
  },

  async getById(id) {
    if (!id) throw new Error('News ID is required')
    const res = await api.get(`/news/${id}`)
    return mapNews(res.data)
  }
}