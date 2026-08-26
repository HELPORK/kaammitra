const router = require('express').Router()
const { upload } = require('../cloudinary.js')
const authMiddleware = require('../middleware/auth')
const User = require('../models/User')

// Upload profile photo
router.post('/profile-photo', authMiddleware, upload.single('photo'), async (req, res) => {
  try {
    const imageUrl = req.file.path

    // Save URL to user profile
    await User.findByIdAndUpdate(req.user._id, { profilePhoto: imageUrl })

    res.json({ success: true, url: imageUrl })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router