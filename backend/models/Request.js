const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  subDivision: {
    type: String,
    required: true,
    enum: ['Content Creator', 'Creative Design', 'Media Production', 'Marketing Strategist']
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Review', 'Completed', 'Rejected'],
    default: 'Pending'
  },
  dueDate: {
    type: Date,
    required: true
  },
  attachments: [{
    filename: String,
    path: String,
    mimetype: String
  }],
  requester: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  requesterDivision: {
    type: String,
    required: true
  },
  notes: {
    type: String,
    default: ''
  },
  assignedTo: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Request', requestSchema);
