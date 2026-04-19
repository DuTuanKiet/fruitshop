const News = require('../models/news');

/* ================= CREATE ================= */
exports.create = async (data, file) => {
  const { title, sourceUrl, status, publishedAt } = data

  if (!file) {
    throw new Error('MissingThumbnail')
  }

  const thumbnail = `/uploads/news/${file.filename}`

  if (!title || !sourceUrl) {
    throw new Error('MissingNewsData')
  }

  return await News.create({
    title,
    sourceUrl,
    thumbnail,
    status: status || 'published',
    publishedAt: publishedAt || Date.now()
  })
}

/* ================= GET ALL ================= */
exports.getAll = async (query) => {
  const { keyword = '', status, skip = 0, limit = 10 } = query;

  const filter = {};

  if (keyword) {
    filter.title = { $regex: keyword, $options: 'i' };
  }

  if (status) {
    filter.status = status;
  }

  const totalItems = await News.countDocuments(filter);

  const data = await News.find(filter)
    .sort({ publishedAt: -1 })
    .skip(skip)
    .limit(limit);

  return { data, totalItems };
};

/* ================= GET BY ID ================= */
exports.getById = async (id) => {
  const news = await News.findById(id);
  if (!news) throw new Error('NewsNotFound');
  return news;
};

/* ================= UPDATE ================= */
exports.update = async (id, data, file) => {
  const updateData = { ...data }

  if (file) {
    updateData.thumbnail = `/uploads/news/${file.filename}`
  }

  const news = await News.findByIdAndUpdate(id, updateData, { new: true })

  if (!news) throw new Error('NewsNotFound')

  return news
}

/* ================= DELETE ================= */
exports.remove = async (id) => {
  const news = await News.findByIdAndDelete(id);
  if (!news) throw new Error('NewsNotFound');
};
