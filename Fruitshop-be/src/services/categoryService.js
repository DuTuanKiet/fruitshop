const Category = require('../models/category')

/* CREATE */
exports.createCategory = async(data)=>{

  const { name, type, minPrice, maxPrice } = data

  if(!name?.trim())
    throw new Error('Tên danh mục không hợp lệ')

  if(!['product','price'].includes(type))
    throw new Error('Type không hợp lệ')

  const trimmedName = name.trim()

  const exist = await Category.findOne({ name: trimmedName })

  if(exist)
    throw new Error('Danh mục đã tồn tại')

  const category = new Category({
    name: trimmedName,
    type,
    minPrice: type === 'price' ? Number(minPrice) : null,
    maxPrice: type === 'price' ? Number(maxPrice) : null
  })

  await category.save()

  return category
}


/* GET LIST */
exports.getCategories = async(type)=>{

  const query = type ? { type } : {}

  return Category
  .find(query)
  .sort({ createdAt:-1 })

}


/* GET BY ID */
exports.getCategoryById = async(id)=>{

  const cat = await Category.findById(id)

  if(!cat)
    throw new Error('CategoryNotFound')

  return cat
}


/* UPDATE */
exports.updateCategory = async(id,data)=>{

  const { name,type,minPrice,maxPrice } = data

  if(!name?.trim())
    throw new Error('Tên danh mục không hợp lệ')

  if(!['product','price'].includes(type))
    throw new Error('Type không hợp lệ')

  const trimmedName = name.trim()

  const duplicate = await Category.findOne({
    name: trimmedName,
    _id: { $ne:id }
  })

  if(duplicate)
    throw new Error('Danh mục đã tồn tại')

  const update = {
    name: trimmedName,
    type
  }

  if(type === 'price'){

    if(minPrice == null || maxPrice == null)
      throw new Error('Danh mục giá cần minPrice và maxPrice')

    update.minPrice = Number(minPrice)
    update.maxPrice = Number(maxPrice)

  }else{

    update.minPrice = null
    update.maxPrice = null

  }

  const updated = await Category.findByIdAndUpdate(
    id,
    update,
    { new:true, runValidators:true }
  )

  if(!updated)
    throw new Error('CategoryNotFound')

  return updated
}


/* DELETE */
exports.deleteCategory = async(id)=>{

  const deleted = await Category.findByIdAndDelete(id)

  if(!deleted)
    throw new Error('CategoryNotFound')

}