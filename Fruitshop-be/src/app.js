require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

/* Routes */
const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const behaviorRoutes = require('./routes/behaviorRoutes');
const userRoutes = require('./routes/userRoutes');
const promotionRoutes = require('./routes/promotionRoutes');
const uploadProductImageRoutes = require('./routes/uploadProductImageRoutes');
const newsRoutes = require('./routes/newsRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const storeSettingRoutes = require('./routes/storeSettingRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const recommendationRoutes = require('./routes/recommendationRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const giftboxRoutes = require('./routes/giftboxRoutes');

/* Config */
const connectDB = require('./config/db');
const PORT = require('./config/server');

const app = express();

/* ===== Middleware ===== */
app.use(cors({
  origin: 
  [
  'http://localhost:5173',
  'http://192.168.1.12:5173'
  ]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ===== STATIC UPLOAD (DUY NHẤT 1 LẦN) ===== */
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

/*
   Sau khi mount dòng này:
   http://localhost:5000/uploads/news/abc.jpg  -> truy cập được ảnh
   http://localhost:5000/uploads/products/xyz.jpg -> truy cập được ảnh
*/

/* ===== Routes ===== */
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/behaviors', behaviorRoutes);
app.use('/api', analyticsRoutes);
app.use('/api/recommendation', recommendationRoutes);
app.use('/api/users', userRoutes);
app.use('/api/promotions', promotionRoutes);  
app.use('/api/uploadProductImage', uploadProductImageRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/settings', storeSettingRoutes);
app.use('/api', dashboardRoutes);
app.use("/api/invoice", require("./routes/invoiceRoutes"));
app.use("/api/giftbox", require("./routes/giftboxRoutes"));

// Link ảnh
// app.use('/uploads/giftbox', express.static('D:/fruitshop-web/Fruitshop-be/uploads/giftbox'));
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

/* ===== Health check ===== */
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', time: new Date() });
});

/* ===== MongoDB ===== */
connectDB();

/* ===== Global error handler ===== */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error'
  });
});

/* ===== Start server ===== */
app.listen(PORT, () => {
  console.log(`Server đang chạy trên http://localhost:${PORT}`);
});
