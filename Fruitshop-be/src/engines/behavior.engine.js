const Behavior = require('../models/behavior')
const Product = require('../models/product')
const UserPreference = require('../models/userPreference')

const weightMap = {
  view: 0.2,
  add_to_cart: 0.5,
  purchase: 1,
  ignore: -0.3,
  search: 0.1
}

module.exports = async function analyzeBehavior(userId) {
  let pref = await UserPreference.findOne({ user: userId })

  if (!pref) {
    pref = await UserPreference.create({ user: userId })
  }

  const behaviors = await Behavior.find({ userId })
    .sort({ createdAt: -1 })
    .limit(50)

  for (const b of behaviors) {
    if (!b.productId) continue

    const product = await Product.findById(b.productId)
    if (!product || !product.attributes) continue

    const attrs = Object.fromEntries(product.attributes)
    const weight = weightMap[b.action] || 0.1

    for (const key in attrs) {
      const current = pref.preferences.get(key) || 0
      pref.preferences.set(key, current + attrs[key] * weight)
    }
  }

  await pref.save()
  return pref
}