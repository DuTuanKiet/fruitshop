const mongoose = require("mongoose");
const Box = require("../models/box");
const Budget = require("../models/budget");
const Product = require("../models/product");
const Cart = require("../models/carts");

/* ================= BOX ================= */
exports.getBoxes = async () => {
  return await Box.find({ isActive: true }).sort({ price: 1 });
};

/* ================= BUDGET ================= */
exports.getBudgets = async () => {
  return await Budget.find().sort({ min: 1 });
};

exports.createBudget = async (data) => {
  return await Budget.create(data);
};

exports.deleteBudget = async (id) => {
  return await Budget.findByIdAndDelete(id);
};

/* ================= CATEGORY ================= */
exports.getCategories = async () => {
  return await Product.aggregate([
    { $match: { isPublish: true } },
    {
      $lookup: {
        from: "categories",
        localField: "category",
        foreignField: "_id",
        as: "cat"
      }
    },
    { $unwind: "$cat" },
    {
      $group: {
        _id: "$cat._id",
        name: { $first: "$cat.name" }
      }
    }
  ]);
};

/* ================= PRODUCTS ================= */
exports.getProducts = async ({ category, budgetId, page = 1, limit = 6 }) => {
  console.group("🧠 [SERVICE] getProducts")

  page = parseInt(page) || 1
  limit = parseInt(limit) || 6

  const skip = (page - 1) * limit

  // ✅ MUST INIT FIRST
  let match = {}
  match.isPublish = { $ne: false }

  console.log("input:", { category, budgetId, page, limit })
  console.log("match filter:", match)
  console.log("skip:", skip)

  console.groupEnd()

  if (category && mongoose.Types.ObjectId.isValid(category)) {
    match.category = new mongoose.Types.ObjectId(category)
  }

  if (budgetId && mongoose.Types.ObjectId.isValid(budgetId)) {
    const budget = await Budget.findById(budgetId)
    if (budget) {
      match.price = {
        $gte: budget.min || 0,
        $lte: budget.max
      }
    }
  }

  const excludedCategories = ["Nước ép", "Giỏ quà"]

  let basePipeline = [
    { $match: match },
    {
      $lookup: {
        from: "categories",
        localField: "category",
        foreignField: "_id",
        as: "category"
      }
    },
    { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } }
  ]

  if (!category) {
    basePipeline.push({
      $match: {
        "category.name": { $nin: excludedCategories }
      }
    })
  }

  const totalData = await Product.aggregate([
    ...basePipeline,
    { $count: "total" }
  ])

  const total = totalData[0]?.total || 0

  const products = await Product.aggregate([
    ...basePipeline,
    { $sort: { _id: -1 } },
    { $skip: skip },
    { $limit: limit },
    {
      $project: {
        name: 1,
        price: 1,
        images: 1,
        "category.name": 1
      }
    }
  ])

  return {
    products,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page
  }
};

/* ================= BUILD GIFT BOX ================= */
exports.buildGiftBox = async ({ boxId, items }) => {
  if (!boxId || !items?.length) {
    throw new Error("Thiếu dữ liệu build")
  }

  const box = await Box.findById(boxId)
  if (!box) {
    throw new Error("Box không tồn tại")
  }

  const products = await Product.find({
    _id: { $in: items }
  })

  const itemsTotal = products.reduce((s, p) => s + (p.price || 0), 0)

  const total = itemsTotal + (box.price || 0)

  return {
    box: {
      _id: box._id,
      name: box.name,
      price: box.price
    },
    items: products.map(p => ({
      _id: p._id,
      name: p.name,
      price: p.price,
      images: p.images
    })),
    pricing: {
      itemsTotal,
      total
    }
  }
}