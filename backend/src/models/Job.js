const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  title: { type: String, required: true },
  skill: { type: String, required: true },
  description: { type: String },
  city: { type: String, required: true },
  area: { type: String },
  budget: { type: Number },
  isRecurring: { type: Boolean, default: false },
  scheduledDate: { type: Date },
  status: { type: String, enum: ['open', 'assigned', 'completed'], default: 'open' },
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
