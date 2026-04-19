import api from "./api"

export default {

  async createOrder(data) {
    console.log("[OrderService] createOrder", data)

    const res = await api.post("/orders", data)
    return res.data
  },

  async buyNow(productId, quantity = 1) {
    console.log("[OrderService] buyNow", { productId, quantity })

    const res = await api.post("/orders/buy-now", {
      productId,
      quantity
    })

    return res.data
  },

  async getMyOrders() {
  console.log("[OrderService] getMyOrders")
  const res = await api.get("/orders/my-orders")
  return res.data   // backend trả array

  },

  async getOrderById(id) {

    if (!id) {
      console.error("[OrderService] Missing order ID")
      throw new Error("Order ID is missing")
    }

    console.log("[OrderService] getOrderById", id)

    const res = await api.get(`/orders/${id}`)

    return res.data
  },

  async cancelOrder(id) {

    if (!id) {
      console.error("[OrderService] Missing order ID for cancel")
      throw new Error("Order ID is missing")
    }

    console.log("[OrderService] cancelOrder", id)

    const res = await api.put(`/orders/${id}/cancel`)

    return res.data
  }

}