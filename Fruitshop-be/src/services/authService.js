const User = require('../models/user');
const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');

/**
 * Đăng ký user
 */
exports.register = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw new Error('Vui lòng điền đầy đủ thông tin');
  }

  const emailClean = email.toLowerCase().trim();

  const existingUser = await User.findOne({ email: emailClean });
  if (existingUser) {
    throw new Error('Email đã tồn tại');
  }

  const user = new User({
    name,
    email: emailClean,
    password
  });

  await user.save();

  const token = jwt.sign(
    { id: user._id }, // 🔥 CHUẨN HÓA KEY
    jwtConfig.secret,
    { expiresIn: jwtConfig.expiresIn }
  );

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      provider: user.provider,
      avatar: user.avatar,
      phone: user.phone,
      createdAt: user.createdAt
    }
  };
};

/**
 * Đăng nhập
 */
exports.login = async ({ email, password }) => {
  if (!email || !password) {
    throw new Error('Vui lòng điền đầy đủ email và mật khẩu');
  }

  const emailClean = email.toLowerCase().trim();

  const user = await User.findOne({ email: emailClean }).select('+password');
  if (!user) {
    throw new Error('Sai email hoặc mật khẩu');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new Error('Sai email hoặc mật khẩu');
  }

  const token = jwt.sign(
    { 
      id: user._id,
      role: user.role   
    },
    jwtConfig.secret,
    { expiresIn: jwtConfig.expiresIn }
  );


  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      provider: user.provider,
      avatar: user.avatar,
      phone: user.phone,
      createdAt: user.createdAt
    }
  };
};
