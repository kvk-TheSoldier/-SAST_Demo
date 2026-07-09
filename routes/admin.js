const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   GET /api/admin/dashboard
// @desc    Get admin dashboard
router.get('/dashboard', authMiddleware, adminController.getDashboard);

// @route   GET /api/admin/search
// @desc    Vulnerable admin search endpoint (NoSQL & Command Injection, Hardcoded Secret)
router.get('/search', adminController.searchUsers);

module.exports = router;
