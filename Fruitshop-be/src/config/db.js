const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Đã kết nối với MongoDB');
  } catch (err) {
    console.error('Kết nối với MongoDB đang bị lỗi:', err);
    process.exit(1); 
  }
};

module.exports = connectDB;
