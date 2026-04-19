const service = require("../services/giftboxService");
const Box = require("../models/box");
const Cart = require("../models/carts");
const Product = require("../models/product");

/* ================= ADD TO CART ================= */
exports.addToCart = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: "Chưa đăng nhập" });
    }

    const uid = req.user.id;
    const { boxId, items } = req.body;

    if (!boxId || !items?.length) {
      return res.status(400).json({ message: "Thiếu dữ liệu" });
    }

    // ✅ FIX: let thay vì const
    let cart = await Cart.findOne({ userId: uid })
      .populate("products.productId")
      .populate("giftBoxes.items");

    // tạo cart nếu chưa có
    if (!cart) {
      cart = new Cart({
        userId: uid,
        products: [],
        giftBoxes: []
      });
    }

    if (!cart.giftBoxes) {
      cart.giftBoxes = [];
    }

    const box = await Box.findById(boxId);

    if (!box) {
      return res.status(404).json({ message: "Box không tồn tại" });
    }

    const productsData = await Product.find({ _id: { $in: items } });
    const itemsTotal = productsData.reduce((s, p) => s + (p.price || 0), 0);
    const total = itemsTotal + (box.price || 0);

    cart.giftBoxes.push({
      box: {
        _id: box._id,
        name: box.name,
        price: box.price
      },
      items: productsData.map(p => ({
  _id: p._id,
  name: p.name,
  price: p.price,
  images: p.images
})),
      total,
      quantity: 1
    });

    await cart.save();

    return res.json({
      success: true,
      data: cart
    });

  } catch (err) {
    console.error("ADD TO CART ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id })
      .populate("products.productId")
      .populate("giftBoxes.items"); // 🔥 QUAN TRỌNG

    if (!cart) {
      return res.json({
        success: true,
        data: {
          products: [],
          giftBoxes: []
        }
      });
    }

    return res.json({
      success: true,
      data: cart
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= BOX ================= */
exports.getBoxes = async (req, res) => {
  const data = await service.getBoxes();
  res.json({ success: true, data });
};

/* ================= BUDGET ================= */
exports.getBudgets = async (req, res) => {
  const data = await service.getBudgets();
  res.json({ success: true, data });
};

exports.createBudget = async (req, res) => {
  try {
    const data = await service.createBudget(req.body);
    res.json({ success: true, data });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteBudget = async (req, res) => {
  try {
    await service.deleteBudget(req.params.id);
    res.json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/* ================= CATEGORY ================= */
exports.getCategories = async (req, res) => {
  const data = await service.getCategories();
  res.json({ success: true, data });
};

/* ================= PRODUCTS ================= */
exports.getProducts = async (req, res) => {
  try {
    console.log("📥 QUERY FROM FE:", req.query);

    const result = await service.getProducts(req.query);

    console.log("📤 PRODUCTS RETURN:", result.products?.length);

    return res.json({
      success: true,
      data: result
    });

  } catch (err) {
    console.error("❌ ERROR getProducts:", err);
    res.status(400).json({ message: err.message });
  }
};

/* ================= BUILD ================= */
exports.build = async (req, res) => {
  try {
    const data = await service.buildGiftBox(req.body);

    return res.json({
      success: true,
      data   // ✅ giữ nguyên structure
    });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/* ================= BOX ADMIN ================= */
exports.createBox = async (req, res) => {
  const images = req.files?.map(f => `uploads/giftbox/${f.filename}`) || [];

  const box = await Box.create({
    name: req.body.name,
    price: req.body.price,
    images
  });

  res.json({ success: true, data: box });
};

exports.getGiftBoxById = async (req, res) => {
  try {
    const id = req.params.id;

    /* ================= 1. TRY CART ================= */
    const cart = await Cart.findOne(
      { "giftBoxes._id": id },
      { "giftBoxes.$": 1 }
    );

    if (cart && cart.giftBoxes?.length) {
      const giftBox = cart.giftBoxes[0];

      const products = await Product.find({
        _id: { $in: giftBox.items }
      });

      return res.json({
        success: true,
        source: "cart",
        data: {
          _id: giftBox._id,
          box: giftBox.box,
          items: products.map(p => ({
            _id: p._id,
            name: p.name,
            price: p.price,
            images: p.images
          })),
          total: giftBox.total
        }
      });
    }

    /* ================= 2. FALLBACK ADMIN ================= */
    const box = await Box.findById(id).populate("items.productId");

    if (box) {
      return res.json({
        success: true,
        source: "admin",
        data: {
          _id: box._id,
          box: box.box,
          items: box.items.map(i => ({
            _id: i.productId._id,
            name: i.productId.name,
            price: i.productId.price,
            images: i.productId.images,
            quantity: i.quantity || 1
          })),
          total: box.total
        }
      });
    }

    return res.status(404).json({
      success: false,
      message: "GiftBox not found"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.updateBox = async (req, res) => {
  const { id } = req.params;

  const update = {
    name: req.body.name,
    price: req.body.price
  };

  if (req.files?.length) {
    update.images = req.files.map(f => `uploads/giftbox/${f.filename}`);
  }

  const box = await Box.findByIdAndUpdate(id, update, { new: true });

  res.json({ success: true, data: box });
};

exports.updateGiftBox = async (req, res) => {
  try {
    const giftBoxId = req.params.id;
    const { items, boxId } = req.body;

    // ✅ FIX: thiếu cart
    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const giftBox = cart.giftBoxes.id(giftBoxId);

    if (!giftBox) {
      return res.status(404).json({ message: "GiftBox not found" });
    }

    const box = await Box.findById(boxId);
    const products = await Product.find({ _id: { $in: items } });

    const itemsTotal = products.reduce((s, p) => s + p.price, 0);

    giftBox.box = {
      _id: box._id,
      name: box.name,
      price: box.price
    };

    giftBox.items = items;
    giftBox.total = itemsTotal + box.price;

    await cart.save();

    res.json({
      success: true,
      data: cart
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteBox = async (req, res) => {
  await Box.findByIdAndUpdate(req.params.id, { isActive: false });
  res.json({ success: true });
};