const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Judul request harus diisi'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Deskripsi harus diisi'],
    trim: true,
  },
  subDivision: {
    type: String,
    required: [true, 'Sub divisi harus dipilih'],
    enum: ['Content Creator', 'Creative Design', 'Media Production', 'Marketing Strategist'],
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium',
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Review', 'Completed', 'Rejected'],
    default: 'Pending',
  },
  deadline: {
    type: Date,
    required: [true, 'Deadline harus diisi'],
  },
  requester: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  requesterName: {
    type: String,
    required: true,
  },
  requesterDivision: {
    type: String,
    required: true,
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  attachments: [{
    filename: String,
    originalName: String,
    path: String,
    mimetype: String,
    size: Number,
  }],
  notes: [{
    text: String,
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    authorName: String,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Request', requestSchema);
