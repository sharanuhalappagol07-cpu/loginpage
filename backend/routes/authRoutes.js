const express = require('express');
const router = express.Router();
const { register, login, getDashboard, logout, getMe } = require('../controllers/authController');
const { authenticate } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/dashboard', authenticate, getDashboard);
router.get('/me', authenticate, getMe);
router.post('/logout', authenticate, logout);

module.exports = router;
