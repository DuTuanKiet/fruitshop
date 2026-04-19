import api from "@/services/api"

export default {
  /* ================= BOX API ================= */

  getBoxes: () =>
    api.get("/giftbox/boxes").then(res => res.data.data),

  createBox: (fd) =>
    api.post("/giftbox/boxes", fd).then(res => res.data.data),

  updateBox: (id, fd) =>
    api.put(`/giftbox/boxes/${id}`, fd).then(res => res.data.data),

  deleteBox: (id) =>
    api.delete(`/giftbox/boxes/${id}`).then(res => res.data.data),


  /* ================= BUDGET API ================= */

  // GET LIST
  getBudgets: () =>
    api.get("/giftbox/budgets").then(res => res.data.data),

  // CREATE (GIỮ TÊN CŨ ĐỂ KHÔNG VỠ UI)
  saveBudget: (data) =>
    api.post("/giftbox/budgets", data).then(res => res.data.data),

  // UPDATE (BỔ SUNG MỚI)
  updateBudget: (id, data) =>
    api.put(`/giftbox/budgets/${id}`, data).then(res => res.data.data),

  // DELETE (BỔ SUNG MỚI)
  deleteBudget: (id) =>
    api.delete(`/giftbox/budgets/${id}`).then(res => res.data.data),


  /* ================= CATEGORY API ================= */

  getCategories: () =>
    api.get("/giftbox/categories").then(res => res.data.data)
}