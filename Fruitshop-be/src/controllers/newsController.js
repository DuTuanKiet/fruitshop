const newsService = require('../services/newsService');

exports.getAllNews = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit) || 10, 1);
    const skip = (page - 1) * limit;

    const { data, totalItems } = await newsService.getAll({
      ...req.query,
      skip,
      limit
    });

    res.status(200).json({
      data,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
      currentPage: page
    });

  } catch (err) {
    res.status(500).json({ message: 'Không thể lấy danh sách tin' });
  }
};

exports.getNewsById = async (req, res) => {
  try {
    const news = await newsService.getById(req.params.id);
    res.status(200).json(news);
  } catch {
    res.status(404).json({ error: 'Không tìm thấy tin' });
  }
};

exports.createNews = async (req, res) => {
  try {
    const news = await newsService.create(req.body, req.file);
    res.status(201).json({ message: 'Tạo tin thành công', news });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateNews = async (req, res) => {
  try {
    const news = await newsService.update(req.params.id, req.body, req.file);
    res.status(200).json({ message: 'Cập nhật thành công', news });
  } catch {
    res.status(404).json({ error: 'Không tìm thấy tin' });
  }
};

exports.deleteNews = async (req, res) => {
  try {
    await newsService.remove(req.params.id);
    res.status(200).json({ message: 'Xóa thành công' });
  } catch {
    res.status(404).json({ error: 'Không tìm thấy tin' });
  }
};
