const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const reviewSchema = new mongoose.Schema({
  customer: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String },
  role: { type: String, enum: ['worker', 'customer'], required: true },

  // Worker fields
  skill: { type: String },
  skills: [{ type: String }],
  experience: { type: Number },
  city: { type: String },
  area: { type: String },
  bio: { type: String },
  rateVisit: { type: Number },
  rateDay: { type: Number },
  profilePhoto: { type: String, default: '' },
  workPhotos: [{ type: String }],
  isAvailable: { type: Boolean, default: true },
  reviews: [reviewSchema],
  profileViews: { type: Number, default: 0 },
  callsReceived: { type: Number, default: 0 },

}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function(password) {
  return bcrypt.compare(password, this.password);
};

// Virtual: average rating
userSchema.virtual('avgRating').get(function() {
  if (!this.reviews.length) return 0;
  const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
  return (sum / this.reviews.length).toFixed(1);
});

userSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('User', userSchema);
