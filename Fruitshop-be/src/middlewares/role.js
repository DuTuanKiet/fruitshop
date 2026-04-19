module.exports = (role) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(401).json({ message: 'Chưa xác thực người dùng' });
    }

    // Giữ nguyên logic: chỉ cho đúng role
    if (req.user.role !== role) {
      return res.status(403).json({ message: 'Không đủ quyền truy cập' });
    }

    next();
  };
};
