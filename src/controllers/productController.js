const Product = require('../models/product');

// CREATE
exports.createProduct = async (req, res) => {
    try {
        const product = new Product(req.body);
        const saved = await product.save();
        res.status(201).json({ message: 'Thêm sản phẩm thành công', product: saved });
    } catch(err){
        res.status(400).json({ error: 'Thêm sản phẩm thất bại', details: err.message });
    }
};

// READ ALL
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json({ message: 'Danh sách sản phẩm', products });
    } catch(err) {
        res.status(500).json({ error: 'Không có sản phẩm tồn tại', details: err.message });
    }
};

// READ ONE
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: 'Không tìm thấy sản phẩm' });
        res.json({ message: 'Sản phẩm cần tìm', product });
    } catch(err) {
        res.status(500).json({ error: 'Không tìm thấy sản phẩm', details: err.message });
    }
};

// UPDATE
exports.updateProduct = async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ error: 'Không tìm thấy sản phẩm để cập nhật' });
        res.json({ message: 'Cập nhật thành công', product: updated });
    } catch(err) {
        res.status(400).json({ error: 'Cập nhật thất bại', details: err.message });
    }
};

// DELETE
exports.deleteProduct = async (req, res) => {
    try {
        const deleted = await Product.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Không có sản phẩm để xóa' });
        res.json({ message: 'Đã xóa sản phẩm thành công', product: deleted });
    } catch(err) {
        res.status(500).json({ error: 'Xóa thất bại', details: err.message });
    }
};
