const User = require('../models/User');
const Subscription = require('../models/Subscription');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const crypto = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRY = '7d';
const MAX_LOGIN_ATTEMPTS = 5;
const LOCK_TIME = 15 * 60 * 1000; // 15 minutes

// Helper function to generate tokens
const generateToken = (userId) => {
    return jwt.sign({ user: { id: userId } }, JWT_SECRET, { expiresIn: JWT_EXPIRY });
};

// Register User with validation
exports.registerUser = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, email, password, confirmPassword } = req.body;

        // Validate password match
        if (password !== confirmPassword) {
            return res.status(400).json({ msg: 'Passwords do not match' });
        }

        // Check password strength
        if (password.length < 8) {
            return res.status(400).json({ msg: 'Password must be at least 8 characters long' });
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json({ 
                msg: 'Password must contain uppercase, lowercase, number, and special character' 
            });
        }

        // Check if user already exists
        let user = await User.findOne({ email: email.toLowerCase() });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        user = new User({
            name: name.trim(),
            email: email.toLowerCase(),
            password: hashedPassword,
            emailVerificationToken: crypto.randomBytes(32).toString('hex'),
            emailVerificationTokenExpiry: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
        });

        await user.save();

        // Create free subscription
        const subscription = new Subscription({
            userId: user._id,
            plan: 'free',
            status: 'active'
        });
        await subscription.save();

        const token = generateToken(user._id);

        res.status(201).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                subscriptionTier: user.subscriptionTier
            },
            msg: 'Registration successful! Please verify your email.'
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error during registration' });
    }
};

// Login User with security checks
exports.loginUser = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(401).json({ msg: 'Invalid email or password' });
        }

        // Check if account is locked
        if (user.isAccountLocked) {
            if (user.accountLockExpiry && user.accountLockExpiry > Date.now()) {
                const remainingTime = Math.ceil((user.accountLockExpiry - Date.now()) / 1000 / 60);
                return res.status(403).json({ 
                    msg: `Account is locked. Try again in ${remainingTime} minutes` 
                });
            } else {
                // Unlock account if lock time has expired
                user.isAccountLocked = false;
                user.loginAttempts = 0;
                user.accountLockExpiry = null;
                await user.save();
            }
        }

        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            user.loginAttempts += 1;
            
            if (user.loginAttempts >= MAX_LOGIN_ATTEMPTS) {
                user.isAccountLocked = true;
                user.accountLockExpiry = Date.now() + LOCK_TIME;
                await user.save();
                return res.status(403).json({ 
                    msg: 'Too many login attempts. Account locked for 15 minutes' 
                });
            }
            
            await user.save();
            return res.status(401).json({ msg: 'Invalid email or password' });
        }

        // Reset login attempts on successful login
        user.loginAttempts = 0;
        user.lastLogin = Date.now();
        await user.save();

        const token = generateToken(user._id);

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                subscriptionTier: user.subscriptionTier,
                isEmailVerified: user.isEmailVerified,
                profilePicture: user.profilePicture
            }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error during login' });
    }
};

// Get User Data
exports.getUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        const subscription = await Subscription.findOne({ userId: req.user.id });

        res.json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                profilePicture: user.profilePicture,
                phone: user.phone,
                bio: user.bio,
                subscriptionTier: user.subscriptionTier,
                isEmailVerified: user.isEmailVerified,
                twoFactorEnabled: user.twoFactorEnabled
            },
            subscription: subscription || { plan: 'free', status: 'active' }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error fetching user' });
    }
};

// Update User Profile
exports.updateProfile = async (req, res) => {
    try {
        const { name, phone, bio, profilePicture } = req.body;

        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        if (name) user.name = name;
        if (phone) user.phone = phone;
        if (bio) user.bio = bio;
        if (profilePicture) user.profilePicture = profilePicture;
        
        user.updatedAt = Date.now();
        await user.save();

        res.json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                profilePicture: user.profilePicture,
                phone: user.phone,
                bio: user.bio
            }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error updating profile' });
    }
};

// Change Password
exports.changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword, confirmPassword } = req.body;

        if (newPassword !== confirmPassword) {
            return res.status(400).json({ msg: 'New passwords do not match' });
        }

        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.status(401).json({ msg: 'Current password is incorrect' });
        }

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();

        res.json({ success: true, msg: 'Password changed successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error changing password' });
    }
};

// Verify Email Token
exports.verifyEmail = async (req, res) => {
    try {
        const { token } = req.body;

        const user = await User.findOne({
            emailVerificationToken: token,
            emailVerificationTokenExpiry: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({ msg: 'Invalid or expired verification token' });
        }

        user.isEmailVerified = true;
        user.emailVerificationToken = null;
        user.emailVerificationTokenExpiry = null;
        await user.save();

        res.json({ success: true, msg: 'Email verified successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error verifying email' });
    }
};

// Request Password Reset
exports.requestPasswordReset = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            // Don't reveal if email exists
            return res.json({ success: true, msg: 'If email exists, reset link sent' });
        }

        user.passwordResetToken = crypto.randomBytes(32).toString('hex');
        user.passwordResetTokenExpiry = Date.now() + 60 * 60 * 1000; // 1 hour
        await user.save();

        // In production, send email here
        const resetLink = `${process.env.CLIENT_URL}/reset-password?token=${user.passwordResetToken}`;
        console.log('Password reset link:', resetLink);

        res.json({ 
            success: true, 
            msg: 'Password reset link sent to email',
            testToken: user.passwordResetToken // Remove in production
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error requesting password reset' });
    }
};

// Reset Password with Token
exports.resetPassword = async (req, res) => {
    try {
        const { token, newPassword, confirmPassword } = req.body;

        if (newPassword !== confirmPassword) {
            return res.status(400).json({ msg: 'Passwords do not match' });
        }

        const user = await User.findOne({
            passwordResetToken: token,
            passwordResetTokenExpiry: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({ msg: 'Invalid or expired reset token' });
        }

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        user.passwordResetToken = null;
        user.passwordResetTokenExpiry = null;
        await user.save();

        res.json({ success: true, msg: 'Password reset successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error resetting password' });
    }
};

// Logout (for session management)
exports.logout = async (req, res) => {
    try {
        res.json({ success: true, msg: 'Logged out successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error during logout' });
    }
};

