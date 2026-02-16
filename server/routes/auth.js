const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const { 
    registerUser, 
    loginUser, 
    getUser,
    updateProfile,
    changePassword,
    verifyEmail,
    requestPasswordReset,
    resetPassword,
    logout
} = require('../controllers/authController');

// @route   POST api/auth/register
// @desc    Register user with validation
// @access  Public
router.post('/register', [
    body('name', 'Name is required').trim().notEmpty(),
    body('email', 'Please include a valid email').isEmail().normalizeEmail(),
    body('password', 'Password must be at least 8 characters').isLength({ min: 8 }),
    body('confirmPassword', 'Passwords must match').custom((value, { req }) => value === req.body.password)
], registerUser);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', [
    body('email', 'Please include a valid email').isEmail().normalizeEmail(),
    body('password', 'Password is required').notEmpty()
], loginUser);

// @route   GET api/auth/user
// @desc    Get user data
// @access  Private
router.get('/user', auth, getUser);

// @route   PUT api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, updateProfile);

// @route   POST api/auth/change-password
// @desc    Change user password
// @access  Private
router.post('/change-password', auth, [
    body('currentPassword', 'Current password is required').notEmpty(),
    body('newPassword', 'New password must be at least 8 characters').isLength({ min: 8 }),
    body('confirmPassword', 'Passwords must match').custom((value, { req }) => value === req.body.newPassword)
], changePassword);

// @route   POST api/auth/verify-email
// @desc    Verify email with token
// @access  Public
router.post('/verify-email', [
    body('token', 'Token is required').notEmpty()
], verifyEmail);

// @route   POST api/auth/forgot-password
// @desc    Request password reset
// @access  Public
router.post('/forgot-password', [
    body('email', 'Please include a valid email').isEmail().normalizeEmail()
], requestPasswordReset);

// @route   POST api/auth/reset-password
// @desc    Reset password with token
// @access  Public
router.post('/reset-password', [
    body('token', 'Token is required').notEmpty(),
    body('newPassword', 'New password must be at least 8 characters').isLength({ min: 8 }),
    body('confirmPassword', 'Passwords must match').custom((value, { req }) => value === req.body.newPassword)
], resetPassword);

// @route   POST api/auth/logout
// @desc    Logout user
// @access  Private
router.post('/logout', auth, logout);

module.exports = router;
