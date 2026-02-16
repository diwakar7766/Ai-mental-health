// Placeholder/dummy controllers for missing exports
exports.getUser = (req, res) => {
    res.status(200).json({ msg: 'getUser placeholder' });
};

exports.updateProfile = (req, res) => {
    res.status(200).json({ msg: 'updateProfile placeholder' });
};

exports.changePassword = (req, res) => {
    res.status(200).json({ msg: 'changePassword placeholder' });
};

exports.verifyEmail = (req, res) => {
    res.status(200).json({ msg: 'verifyEmail placeholder' });
};

exports.requestPasswordReset = (req, res) => {
    res.status(200).json({ msg: 'requestPasswordReset placeholder' });
};

exports.resetPassword = (req, res) => {
    res.status(200).json({ msg: 'resetPassword placeholder' });
};

exports.logout = (req, res) => {
    res.status(200).json({ msg: 'logout placeholder' });
};
const User = require('../models/User');
const Subscription = require('../models/Subscription');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const crypto = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRY = '7d';

const generateToken = (userId) =>
    jwt.sign({ user: { id: userId } }, JWT_SECRET, { expiresIn: JWT_EXPIRY });

exports.registerUser = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, email, password, confirmPassword } = req.body;

        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({ msg: 'All fields are required' });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ msg: 'Passwords do not match' });
        }

        if (password.length < 8) {
            return res.status(400).json({ msg: 'Password too short' });
        }

        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = new User({
            name: name.trim(),
            email: email.toLowerCase(),
            password: hashedPassword,
            subscriptionTier: 'free',
            loginAttempts: 0,
            isAccountLocked: false,
            isEmailVerified: false,
            emailVerificationToken: crypto.randomBytes(32).toString('hex'),
            emailVerificationTokenExpiry: Date.now() + 24 * 60 * 60 * 1000
        });

        await user.save();

        await new Subscription({
            userId: user._id,
            plan: 'free',
            status: 'active'
        }).save();

        const token = generateToken(user._id);

        res.status(201).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                subscriptionTier: user.subscriptionTier
            }
        });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(401).json({ msg: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ msg: 'Invalid email or password' });
        }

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
                subscriptionTier: user.subscriptionTier
            }
        });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};
