function rankProducts(products, pref) {

  return products.map(p => {

    let score = 0

    const categoryPref = pref.categories.find(
      c => c.category === p.category
    )

    const brandPref = pref.brands.find(
      b => b.brand === p.brand
    )

    if (categoryPref) score += categoryPref.score
    if (brandPref) score += brandPref.score

    if (p.popularityScore)
      score += p.popularityScore * 0.1

    if (p.discountPrice)
      score += 0.2

    const days =
      (Date.now() - new Date(p.createdAt)) / 86400000

    if (days < 7)
      score += 0.3

    return {
      product: p,
      score
    }

  })
  .sort((a, b) => b.score - a.score)
}