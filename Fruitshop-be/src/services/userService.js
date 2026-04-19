const User = require('../models/user');

/* ========== USER SIDE ========== */

exports.getMe = async (userId) => {
  const user = await User.findById(userId).select('-password -__v');
  if (!user) {
    const error = new Error('UserNotFound');
    error.status = 404;
    throw error;
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    avatar: user.avatar,
    provider: user.provider,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt
  };
};

exports.updateMe = async (userId, data) => {
  const allowedFields = ['name', 'phone', 'avatar'];
  const updateData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  const user = await User.findByIdAndUpdate(
    userId,
    updateData,
    { new: true, runValidators: true }
  ).select('-password -__v');

  if (!user) {
    const error = new Error('UserNotFound');
    error.status = 404;
    throw error;
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    avatar: user.avatar,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt
  };
};

exports.changePassword = async (userId, oldPassword, newPassword) => {
  if (!newPassword || newPassword.length < 6) {
    const error = new Error('PasswordTooShort');
    error.status = 400;
    throw error;
  }

  const user = await User.findById(userId).select('+password');
  if (!user) {
    const error = new Error('UserNotFound');
    error.status = 404;
    throw error;
  }

  if (user.provider !== 'local') {
    const error = new Error('CannotChangeGooglePassword');
    error.status = 400;
    throw error;
  }

  const isMatch = await user.comparePassword(oldPassword);
  if (!isMatch) {
    const error = new Error('WrongOldPassword');
    error.status = 400;
    throw error;
  }

  user.password = newPassword;
  await user.save();
  return true;
};

/* ========== ADMIN SIDE ========== */

exports.getAllUsers = async () => {
  return await User.find().select('-password -__v');
};

exports.getUserById = async (id) => {
  const user = await User.findById(id).select('-password -__v');
  if (!user) {
    const error = new Error('UserNotFound');
    error.status = 404;
    throw error;
  }
  return user;
};

exports.updateUserRole = async (id, role) => {
  const user = await User.findByIdAndUpdate(
    id,
    { role },
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) {
    const error = new Error('UserNotFound');
    error.status = 404;
    throw error;
  }
  return user;
};

exports.toggleUserStatus = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    const error = new Error('UserNotFound');
    error.status = 404;
    throw error;
  }

  user.isActive = !user.isActive;
  await user.save();
  return user;
};
