import api from "./api"

const productService = {

  async getAllProducts(filters = {}) {

    const params = {}

    if (filters.categories?.length) {
      params.categories = filters.categories.join(",")
    }

    if (filters.minPrice != null) {
      params.minPrice = filters.minPrice
    }

    if (filters.maxPrice != null) {
      params.maxPrice = filters.maxPrice
    }

    if (filters.search) {
      params.search = filters.search
    }

    if (filters.sort) {
      params.sort = filters.sort
    }

    const res = await api.get("/products", { params })

    return res.data
  },

  async searchProducts(keyword) {
    const res = await api.get("/products", {
      params: { search: keyword }
    })

    return res.data
  },

  async getProductById(id) {
    const res = await api.get(`/products/${id}`)
    return res.data?.data || res.data || null
  },

  async createProduct(data) {
    const res = await api.post("/products", data)
    return res.data
  },

  async updateProduct(id, data) {
    const res = await api.put(`/products/${id}`, data)
    return res.data
  },

  async deleteProduct(id) {
    const res = await api.delete(`/products/${id}`)
    return res.data
  }

}

export default productService