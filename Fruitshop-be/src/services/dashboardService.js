const User = require('../models/user')
const Product = require('../models/product')
const Order = require('../models/order')
const Behavior = require('../models/behavior')

exports.getOverview = async () => {

  /* ================= STATS ================= */

  const users = await User.countDocuments()

  const products = await Product.countDocuments()

  const orders = await Order.countDocuments()

  const revenueAgg = await Order.aggregate([
    {
      $group: {
        _id: null,
        total: { $sum: "$totalPrice" }
      }
    }
  ])

  const revenue = revenueAgg[0]?.total || 0


  /* ================= RECENT ORDERS ================= */

  const recentOrders = await Order.find()
    .populate('userId', 'name')
    .sort({ createdAt: -1 })
    .limit(5)

  const formattedOrders = recentOrders.map(o => ({
    _id: o._id,
    user: { name: o.userId?.name },
    totalPrice: o.totalPrice,
    status: o.status
  }))


  /* ================= TOP PRODUCTS ================= */

  const topProducts = await Order.aggregate([
    { $unwind: "$items" },

    {
      $group: {
        _id: "$items.productId",
        sold: { $sum: "$items.quantity" },
        revenue: {
          $sum: { $multiply: ["$items.price", "$items.quantity"] }
        }
      }
    },

    { $sort: { sold: -1 } },

    { $limit: 5 },

    {
      $lookup: {
        from: "products",
        localField: "_id",
        foreignField: "_id",
        as: "product"
      }
    },

    { $unwind: "$product" }
  ])

  const formattedProducts = topProducts.map(p => ({
    _id: p.product._id,
    name: p.product.name,
    image: p.product.images?.[0] || null,
    category: p.product.category,
    sold: p.sold,
    revenue: p.revenue
  }))


  /* ================= REVENUE CHART ================= */

  const revenueChart = await Order.aggregate([
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" }
        },
        revenue: { $sum: "$totalPrice" }
      }
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } }
  ])

  const formattedRevenue = revenueChart.map(r => ({
    month: `${r._id.month}/${r._id.year}`,
    revenue: r.revenue
  }))


  /* ================= USER BEHAVIOR ================= */

  const behaviorAgg = await Behavior.aggregate([
    {
      $group: {
        _id: "$action",
        total: { $sum: 1 }
      }
    }
  ])

  const behavior = {
    views: 0,
    addToCart: 0,
    purchases: 0
  }

  behaviorAgg.forEach(b => {
    if (b._id === "view") behavior.views = b.total
    if (b._id === "add_to_cart") behavior.addToCart = b.total
    if (b._id === "buy_now") behavior.purchases = b.total
  })


  return {
    stats: {
      users,
      products,
      orders,
      revenue
    },

    recentOrders: formattedOrders,

    topProducts: formattedProducts,

    charts: {
      revenue: formattedRevenue,
      behavior
    }
  }
}