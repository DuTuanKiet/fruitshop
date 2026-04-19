const DEFAULT_WEIGHTS = {
  preference: 0.4,
  collaborative: 0.25,
  popularity: 0.2,
  similarity: 0.1,
  recency: 0.05
}

function hybridScore(product, pref = {}, stats = {}) {

  const {
    preference,
    collaborative,
    popularity,
    similarity,
    recency
  } = DEFAULT_WEIGHTS

  let preferenceScore = 0
  let collaborativeScore = 0
  let popularityScore = 0
  let similarityScore = 0
  let recencyScore = 0

  /* ================= PREFERENCE ================= */

  if (pref?.categories?.includes(product.category)) {
    preferenceScore += 1
  }

  if (pref?.keywords?.length) {

    const name = product.name.toLowerCase()

    pref.keywords.forEach(k => {

      if (name.includes(k.toLowerCase()))
        preferenceScore += 0.3

    })

  }

  preferenceScore = Math.min(preferenceScore, 1)

  /* ================= COLLABORATIVE ================= */

  if (stats?.collaborative) {

    collaborativeScore =
      stats.collaborative[product._id] || 0

  }

  /* ================= POPULARITY ================= */

  const views =
    stats?.views?.[product._id] || 0

  const purchases =
    stats?.purchases?.[product._id] || 0

  popularityScore =
    Math.log(1 + views) * 0.3 +
    Math.log(1 + purchases) * 0.7

  /* ================= SIMILARITY ================= */

  if (pref?.priceRange) {

    const price =
      product.discountPrice ||
      product.originalPrice ||
      product.price

    const min = pref.priceRange.min
    const max = pref.priceRange.max

    if (price >= min && price <= max) {
      similarityScore = 1
    }

  }

  /* ================= RECENCY ================= */

  if (product.createdAt) {

    const days =
      (Date.now() -
        new Date(product.createdAt)) /
      (1000 * 60 * 60 * 24)

    recencyScore = Math.max(0, 1 - days / 60)

  }

  /* ================= FINAL SCORE ================= */

  return (
    preferenceScore * preference +
    collaborativeScore * collaborative +
    popularityScore * popularity +
    similarityScore * similarity +
    recencyScore * recency
  )
}

function rankProducts(products, pref, stats = {}) {

  return products
    .map(product => ({
      product,
      score: hybridScore(product, pref, stats)
    }))
    .sort((a, b) => b.score - a.score)

}

module.exports = {
  rankProducts
}