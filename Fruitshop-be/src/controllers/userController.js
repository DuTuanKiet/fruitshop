const User = require('../models/user');

// ===== USER =====
exports.getMe = async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  res.json({ user });
};

exports.updateMe = async (req, res) => {
  const updates = req.body;
  const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select('-password');
  res.json({ user });
};

exports.changePassword = async (req, res) => {
  const user = await User.findById(req.user.id).select('+password');
  user.password = req.body.password;
  await user.save();
  res.json({ message: 'Đổi mật khẩu thành công' });
};

// ===== ADMIN =====
exports.getAllUsers = async (req, res) => {
  const users = await User.find().select('-password');
  res.json({ users });
};

exports.getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ message: 'Không tìm thấy user' });
  res.json({ user });
};

exports.toggleUserStatus = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'Không tìm thấy user' });

  user.isActive = !user.isActive;
  await user.save();

  res.json({ message: 'Cập nhật trạng thái thành công', user });
};

exports.updateUserRole = async (req, res) => {
  const { role } = req.body;

  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'Không tìm thấy user' });

  user.role = role;
  await user.save();

  res.json({ message: 'Cập nhật vai trò thành công', user });
};
