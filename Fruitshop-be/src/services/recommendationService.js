const Product = require("../models/product")
const UserPreference = require("../models/userPreference")
const Behavior = require("../models/behavior")
const collaborativeService = require("./collaborativeService")
const { rankProducts } = require("../engines/ranking.engine")

const DEFAULT_LIMIT = 4
const RANDOM_POOL = 30

async function recommendProducts(userId, query = "", limit) {

  const safeLimit = Number(limit) > 0 ? Number(limit) : DEFAULT_LIMIT

  console.log("\n================ RECOMMEND START ================")
  console.log("userId:", userId)
  console.log("query:", query)
  console.log("limit:", safeLimit)

  const products = await Product.find().limit(300).lean()

  /* ================= SEARCH ================= */

  let searchProducts = []

  const keyword = normalize(query)

  if (keyword) {
    searchProducts = products.filter(p =>
      normalize(p.name).includes(keyword)
    )
  }

  /* ================= RECOMMEND ================= */

  let recommendedList = []

  if (!userId) {
    // guest → trending
    recommendedList = await getTrendingProducts()
  } else {

    let user = null

    if (userId) {
      user = userId // tránh crash nếu null
    }

    const [pref, recentBehaviors, stats, collabScores] = await Promise.all([
      UserPreference.findOne({ user: userId }),
      Behavior.find({ userId, action: "view" })
        .sort({ createdAt: -1 })
        .limit(10),
      getBehaviorStats(),
      collaborativeService.getScores(userId)
    ])

    const viewedIds = recentBehaviors.map(b => b.productId.toString())

    const viewedProducts = await Product.find({
      _id: { $in: viewedIds }
    }).lean()

    let ranked = pref
      ? rankProducts(products, pref)
      : products.map(p => ({ product: p, score: 0 }))

    ranked.forEach(item => {
      const p = item.product
      const id = p._id.toString()

      viewedProducts.forEach(vp => {
        if (p.category?.toString() === vp.category?.toString()) {
          item.score += 15
        }
      })

      if (collabScores?.[id]) {
        item.score += collabScores[id] * 2
      }

      const views = stats.views[id] || 0
      const buys = stats.purchases[id] || 0

      item.score += Math.log1p(views) * 0.5
      item.score += Math.log1p(buys) * 1.5
    })

    ranked.sort((a, b) => b.score - a.score)

    let pool = ranked.slice(0, RANDOM_POOL)
    pool = shuffle(pool)

    recommendedList = pool.map(r => ({
      ...r.product,
      score: Number(r.score.toFixed(2))
    }))
  }

  /* ================= FINAL ================= */

 const finalSearch = searchProducts.slice(0, safeLimit)
const finalRecommend = recommendedList.slice(0, safeLimit)

/* ===== DEBUG ===== */

console.log("👉 SEARCH RAW:", searchProducts.length)
console.log("👉 RECOMMEND RAW:", recommendedList.length)

console.log("FINAL SEARCH:", finalSearch.length)
console.log("FINAL RECOMMEND:", finalRecommend.length)

console.log("===== DEBUG ORDER =====")

finalRecommend.forEach((p, i) => {
  console.log(
    `${i + 1}. ${p.name} | score: ${p.score || 0}`
  )
})

console.log("===== END RECOMMEND =====\n")

/* ===== RETURN ===== */

return {
  search: finalSearch,
  recommend: finalRecommend
}
}

/* ================= TRENDING ================= */

async function getTrendingProducts() {
  const stats = await getBehaviorStats()
  const products = await Product.find().limit(200).lean()

  const ranked = products.map(p => {
    const id = p._id.toString()
    const views = stats.views[id] || 0
    const buys = stats.purchases[id] || 0

    const score =
      Math.log1p(views) * 0.4 +
      Math.log1p(buys) * 1.2

    return { product: p, score }
  })

  ranked.sort((a, b) => b.score - a.score)

  let pool = ranked.slice(0, RANDOM_POOL)
  pool = shuffle(pool)

  return pool.map(r => ({
    ...r.product,
    score: Number(r.score.toFixed(2))
  }))
}

/* ================= STATS ================= */

async function getBehaviorStats() {
  const oneMonthAgo = new Date()
  oneMonthAgo.setDate(oneMonthAgo.getDate() - 30)

  const behaviors = await Behavior.find({
    createdAt: { $gte: oneMonthAgo }
  }).select("productId action").lean()

  const stats = { views: {}, purchases: {} }

  behaviors.forEach(b => {
    const id = b.productId?.toString()
    if (!id) return

    if (b.action === "view") {
      stats.views[id] = (stats.views[id] || 0) + 1
    }

    if (b.action === "purchase") {
      stats.purchases[id] = (stats.purchases[id] || 0) + 1
    }
  })

  return stats
}

/* ================= UTIL ================= */

function normalize(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

function shuffle(arr) {
  return [...arr]
    .map(item => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item)
}

module.exports = { recommendProducts }