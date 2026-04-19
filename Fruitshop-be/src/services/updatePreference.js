const UserPreference = require("../models/userPreference")
const BehaviorScore = require("../config/behaviorScore")
const Product = require("../models/product")

async function updatePreference(userId, productId, action){

  const weight = BehaviorScore[action] || 0

  const product = await Product.findById(productId)

  if(!product) return

  let pref = await UserPreference.findOne({ user:userId })

  if(!pref){
    pref = new UserPreference({
      user:userId,
      categories:[],
      brands:[]
    })
  }

  updateCategory(pref, product.category, weight)

  if(product.brand){
    updateBrand(pref, product.brand, weight)
  }

  pref.lastUpdated = new Date()

  await pref.save()

}

function updateCategory(pref, category, weight){

  const item = pref.categories.find(c=>c.category === category)

  if(item){

    item.score += weight

  }else{

    pref.categories.push({
      category,
      score:weight
    })

  }

}

function updateBrand(pref, brand, weight){

  const item = pref.brands.find(b=>b.brand === brand)

  if(item){

    item.score += weight

  }else{

    pref.brands.push({
      brand,
      score:weight
    })

  }

}

module.exports = updatePreference