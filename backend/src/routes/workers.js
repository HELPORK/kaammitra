const router = require('express').Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

// Get all workers with filters
router.get('/', async (req, res) => {
  try {
    const { skill, city, minRate, maxRate, available, search } = req.query;
    let query = { role: 'worker' };

    if (skill) query.skill = { $regex: skill, $options: 'i' };
    if (city) query.city = { $regex: city, $options: 'i' };
    if (available === 'true') query.isAvailable = true;
    if (minRate || maxRate) {
      query.rateVisit = {};
      if (minRate) query.rateVisit.$gte = Number(minRate);
      if (maxRate) query.rateVisit.$lte = Number(maxRate);
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { skill: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } }
      ];
    }

    const workers = await User.find(query).select('-password').sort({ createdAt: -1 });
    res.json(workers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single worker profile
router.get('/:id', async (req, res) => {
  try {
    const worker = await User.findById(req.params.id).select('-password');
    if (!worker) return res.status(404).json({ message: 'Worker not found' });
    // Increment profile views
    await User.findByIdAndUpdate(req.params.id, { $inc: { profileViews: 1 } });
    res.json(worker);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add review to worker
router.post('/:id/review', authMiddleware, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const worker = await User.findById(req.params.id);
    if (!worker) return res.status(404).json({ message: 'Worker not found' });

    worker.reviews.push({ customer: req.user.name, rating, comment });
    await worker.save();
    res.json(worker);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Toggle availability
router.patch('/availability', authMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { isAvailable: req.body.isAvailable },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
