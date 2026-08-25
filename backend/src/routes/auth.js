const router = require('express').Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'kaammitra_secret_2025', { expiresIn: '30d' });

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, phone, password, role, skill, experience, city, area, bio, rateVisit, rateDay, skills } = req.body;

    const existing = await User.findOne({ phone });
    if (existing) return res.status(400).json({ message: 'Phone number already registered' });

    const user = await User.create({ name, phone, password, role, skill, experience, city, area, bio, rateVisit, rateDay, skills });
    const token = signToken(user._id);

    res.status(201).json({ token, user: { ...user.toJSON(), password: undefined } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;
    const user = await User.findOne({ phone });
    if (!user) return res.status(400).json({ message: 'Phone number not registered' });

    if (password && user.password) {
      const valid = await user.comparePassword(password);
      if (!valid) return res.status(400).json({ message: 'Wrong password' });
    }

    const token = signToken(user._id);
    res.json({ token, user: { ...user.toJSON(), password: undefined } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get current user
router.get('/me', authMiddleware, async (req, res) => {
  res.json(req.user);
});

// Update profile
router.put('/me', authMiddleware, async (req, res) => {
  try {
    const updates = req.body;
    delete updates.password;
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
