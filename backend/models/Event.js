const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    date: { type: String, required: true },
    venue: { type: String, required: true },
    category: {
      type: String,
      enum: ['Technical', 'Cultural', 'Workshop', 'Other'],
      default: 'Technical',
    },
    points: { type: Number, default: 0 },
    registrationOpen: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', EventSchema);
