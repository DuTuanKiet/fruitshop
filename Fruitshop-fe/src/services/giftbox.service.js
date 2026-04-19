import api from "./api"

export default {
  /* ================= BOX ================= */

  async getBoxes() {
    const res = await api.get("/giftbox/boxes")
    return res.data.data
  },

async getGiftBoxById(id) {
  const res = await api.get(`/giftbox/${id}`)
  return res.data?.data || res.data
},

  /* ================= BUDGET ================= */

  async getBudgets() {
    const res = await api.get("/giftbox/budgets")
    return res.data.data
  },

  /* ================= CATEGORY ================= */

  async getCategories() {
    const res = await api.get("/giftbox/categories")
    return res.data.data
  },

  /* ================= PRODUCTS ================= */

async getProducts(params) {
  console.group("📦 [API] getProducts")

  console.log("params:", params)

  try {
    const res = await api.get("/giftbox/products", { params })

    console.log("raw response:", res)

    const data = res?.data?.data || res?.data || []

    console.log("parsed data:", data)

    console.groupEnd()
    return data
  } catch (err) {
    console.error("❌ getProducts ERROR:", err)
    console.groupEnd()
    throw err
  }
},

  /* ================= BUILD ================= */

  async build(data) {
    const res = await api.post("/giftbox/build", data)
    return res.data.data
  },

  /* ================= UPDATE (🆕 FIX QUAN TRỌNG) ================= */

  async updateGiftBox(id, data) {
    const res = await api.put(`/giftbox/${id}`, data)
    return res.data.data
  },

  /* ================= CART ================= */

  async addToCart(data) {
    const res = await api.post("/giftbox/add-to-cart", data)
    return res.data.data || res.data
  }
}