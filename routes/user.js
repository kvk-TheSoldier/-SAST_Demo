const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   GET /api/user/profile
// @desc    Get current user profile
router.get('/profile', authMiddleware, userController.getProfile);

// @route   PUT /api/user/profile
// @desc    Update user profile settings (Secure)
router.put('/profile', authMiddleware, userController.updateProfile);

// @route   PUT /api/user/password
// @desc    Change user password (Secure)
router.put('/password', authMiddleware, userController.changePassword);

module.exports = router;
