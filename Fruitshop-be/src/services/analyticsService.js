const Behavior = require("../models/behavior")
const Order = require("../models/order")
const User = require("../models/user")
const Product = require("../models/product")

exports.getDashboard = async (range) => {

  const since = new Date()
  since.setDate(since.getDate() - range)

  /* ================= BASIC STATS ================= */

  const totalViews = await Behavior.countDocuments({
    action: "view",
    createdAt: { $gte: since }
  })

  const totalAddToCart = await Behavior.countDocuments({
    action: "add_to_cart",
    createdAt: { $gte: since }
  })

  const totalPurchases = await Behavior.countDocuments({
    action: "purchase",
    createdAt: { $gte: since }
  })

  const activeUsers = await Behavior.distinct("userId", {
    createdAt: { $gte: since }
  })

  /* ================= DATE FORMAT ================= */

  const dateFormat = {
    $dateToString: {
      format: "%d/%m",
      date: "$createdAt"
    }
  }

  /* ================= USER GROWTH ================= */

  const userGrowthAgg = await User.aggregate([
    { $match: { createdAt: { $gte: since } } },
    {
      $group: {
        _id: dateFormat,
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ])

  const userGrowth = userGrowthAgg.map(u => ({
    label: u._id,
    value: u.count
  }))

  /* ================= VIEWS TREND ================= */

  const viewsAgg = await Behavior.aggregate([
    {
      $match: {
        action: "view",
        createdAt: { $gte: since }
      }
    },
    {
      $group: {
        _id: dateFormat,
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ])

  const views = viewsAgg.map(v => ({
    label: v._id,
    value: v.count
  }))

  /* ================= PURCHASE TREND ================= */

  const purchaseAgg = await Order.aggregate([
    { $match: { createdAt: { $gte: since } } },
    {
      $group: {
        _id: dateFormat,
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ])

  const purchases = purchaseAgg.map(p => ({
    label: p._id,
    value: p.count
  }))

  /* ================= FUNNEL ================= */

  const funnel = [
    { label: "View", value: totalViews },
    { label: "Add To Cart", value: totalAddToCart },
    { label: "Purchase", value: totalPurchases }
  ]

  const max = Math.max(totalViews, 1)

  funnel.forEach(f => {
    f.percent = Math.round((f.value / max) * 100)
  })

  /* ================= CONVERSION ================= */

  const conversion = totalViews
    ? Math.round((totalPurchases / totalViews) * 100)
    : 0

  /* ================= TOP PRODUCTS ================= */

  const topProductsAgg = await Behavior.aggregate([
    { $match: { createdAt: { $gte: since } } },
    {
      $group: {
        _id: "$productId",
        views: {
          $sum: { $cond: [{ $eq: ["$action", "view"] }, 1, 0] }
        },
        cart: {
          $sum: { $cond: [{ $eq: ["$action", "add_to_cart"] }, 1, 0] }
        },
        purchase: {
          $sum: { $cond: [{ $eq: ["$action", "purchase"] }, 1, 0] }
        }
      }
    },
    {
      $addFields: {
        score: {
          $add: [
            "$views",
            { $multiply: ["$cart", 3] },
            { $multiply: ["$purchase", 5] }
          ]
        }
      }
    },
    { $sort: { score: -1 } },
    { $limit: 5 },
    {
      $lookup: {
        from: "products",
        localField: "_id",
        foreignField: "_id",
        as: "product"
      }
    },
    { $unwind: { path: "$product", preserveNullAndEmptyArrays: true } }
  ])

  const topProducts = topProductsAgg.map(p => ({
    name: p.product?.name || "Unknown",
    image: p.product?.images?.[0] || "",
    category: p.product?.category || "",
    score: p.score
  }))

  /* ================= BEHAVIOR LOG ================= */

  const behaviors = await Behavior.find({
    createdAt: { $gte: since }
  })
    .populate("userId", "name")
    .populate("productId", "name")
    .sort({ createdAt: -1 })
    .limit(50)

  const formattedBehaviors = behaviors.map(b => ({
    _id: b._id,
    action: b.action,
    createdAt: b.createdAt,
    user: { name: b.userId?.name },
    product: { name: b.productId?.name }
  }))

  /* ================= RECOMMENDATION METRICS ================= */

  const recommendationViews = await Behavior.countDocuments({
    action: "recommend_view",
    createdAt: { $gte: since }
  })

  const recommendationClicks = await Behavior.countDocuments({
    action: "recommend_click",
    createdAt: { $gte: since }
  })

  const recommendationCTR =
    recommendationViews
      ? Math.round((recommendationClicks / recommendationViews) * 100)
      : 0

/* ================= BEHAVIOR TREND ================= */

const behaviorTrendAgg = await Behavior.aggregate([
  {
    $match: {
      createdAt: { $gte: since }
    }
  },
  {
    $group: {
      _id: {
        date: dateFormat,
        action: "$action"
      },
      count: { $sum: 1 }
    }
  },
  { $sort: { "_id.date": 1 } }
])

const behaviorTrend = behaviorTrendAgg.map(b => ({
  label: b._id.date,
  action: b._id.action,
  value: b.count
}))

  /* ================= AI INSIGHTS ================= */

  const insights = []

  if (conversion < 5) {
    insights.push({
      title: "Conversion thấp",
      description: "Người dùng xem nhiều nhưng ít mua → cần cải thiện recommendation."
    })
  }

  if (totalAddToCart > totalPurchases * 2) {
    insights.push({
      title: "Abandoned Cart cao",
      description: "Nhiều sản phẩm bị bỏ trong giỏ → cần tối ưu checkout."
    })
  }

  return {

    stats: {
      totalViews,
      totalAddToCart,
      totalPurchases,
      activeUsers: activeUsers.length
    },

    charts: {
      views,
      purchases,
      userGrowth,
      conversion,
      funnel,
      engagement: behaviorTrend
    },

    recommendation: {
      views: recommendationViews,
      clicks: recommendationClicks,
      ctr: recommendationCTR
    },

    topProducts,

    behaviors: formattedBehaviors,

    insights
  }
}