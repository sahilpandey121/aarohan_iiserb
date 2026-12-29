const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    points: { type: Number, default: 10 },
    assignedTo: [{ type: String, default: 'all' }], // User IDs or 'all'
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', TaskSchema);
