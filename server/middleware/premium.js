// middleware/premium.js
const User = require('../models/User');

module.exports = async function premiumAccess(req, res, next) {
  try {
    const userId = req.user && req.user.id;
    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    const user = await User.findById(userId);
    if (!user || user.subscriptionTier !== 'premium') {
      return res.status(403).json({ message: 'Premium access required' });
    }
    next();
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
