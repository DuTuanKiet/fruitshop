const service = require('../services/categoryService')


exports.createCategory = async(req,res)=>{

  try{

    const category = await service.createCategory(req.body)

    res.status(201).json(category)

  }catch(err){

    console.error('CREATE CATEGORY ERROR:',err.message)

    res.status(400).json({
      message: err.message
    })

  }

}


exports.getCategories = async(req,res)=>{

  try{

    const data = await service.getCategories(req.query.type)

    res.json(data)

  }catch(err){

    res.status(500).json({
      message: err.message
    })

  }

}


exports.getCategoryById = async(req,res)=>{

  try{

    const cat = await service.getCategoryById(req.params.id)

    res.json(cat)

  }catch(err){

    if(err.message === 'CategoryNotFound')
      return res.status(404).json({ message:'Category not found' })

    res.status(500).json({ message:err.message })

  }

}


exports.updateCategory = async(req,res)=>{

  try{

    const updated = await service.updateCategory(
      req.params.id,
      req.body
    )

    res.json(updated)

  }catch(err){

    res.status(400).json({
      message: err.message
    })

  }

}


exports.deleteCategory = async(req,res)=>{

  try{

    await service.deleteCategory(req.params.id)

    res.json({
      message:'Deleted successfully'
    })

  }catch(err){

    res.status(400).json({
      message: err.message
    })

  }

}