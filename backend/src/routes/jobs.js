const router = require('express').Router();
const Job = require('../models/Job');
const authMiddleware = require('../middleware/auth');

// Post a job
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, skill, description, city, area, budget, isRecurring, scheduledDate } = req.body;
    const job = await Job.create({
      customer: req.user._id,
      customerName: req.user.name,
      customerPhone: req.user.phone,
      title, skill, description, city, area, budget, isRecurring, scheduledDate
    });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all open jobs
router.get('/', async (req, res) => {
  try {
    const { skill, city } = req.query;
    let query = { status: 'open' };
    if (skill) query.skill = { $regex: skill, $options: 'i' };
    if (city) query.city = { $regex: city, $options: 'i' };
    const jobs = await Job.find(query).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get my posted jobs (customer)
router.get('/my', authMiddleware, async (req, res) => {
  try {
    const jobs = await Job.find({ customer: req.user._id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
