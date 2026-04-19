const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth');
const role = require('../middlewares/role'); // 🔥 dùng đúng file
const userController = require('../controllers/userController');

// USER
router.get('/me', auth, userController.getMe);
router.put('/me', auth, userController.updateMe);
router.put('/me/password', auth, userController.changePassword);

// ADMIN
router.get('/admin/users', auth, role('admin'), userController.getAllUsers);
router.get('/admin/users/:id', auth, role('admin'), userController.getUserById);
router.put('/admin/users/:id/toggle-status', auth, role('admin'), userController.toggleUserStatus);
router.put('/admin/users/:id/role', auth, role('admin'), userController.updateUserRole);

module.exports = router;
