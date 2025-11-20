const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { body, validationResult } = require('express-validator');
const Request = require('../models/Request');
const auth = require('../middleware/auth');
const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|mp4|mov|avi/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only images, documents, and videos are allowed'));
    }
  }
});

// @route   GET /api/requests
// @desc    Get all requests (with filters)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { subDivision, status, priority } = req.query;
    const filter = {};

    if (subDivision) filter.subDivision = subDivision;
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    // If not admin, only show own requests
    if (req.user.role !== 'admin') {
      filter.requester = req.user._id;
    }

    const requests = await Request.find(filter)
      .populate('requester', 'name email division')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/requests/:id
// @desc    Get single request
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id)
      .populate('requester', 'name email division');

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if user has access
    if (req.user.role !== 'admin' && request.requester._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(request);
  } catch (error) {
    console.error('Get request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/requests
// @desc    Create new request
// @access  Private
router.post('/', auth, upload.array('attachments', 5), [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('subDivision').isIn(['Content Creator', 'Creative Design', 'Media Production', 'Marketing Strategist']).withMessage('Invalid sub division'),
  body('dueDate').isISO8601().withMessage('Valid due date is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, subDivision, priority, dueDate, notes } = req.body;

    const attachments = req.files ? req.files.map(file => ({
      filename: file.originalname,
      path: file.path,
      mimetype: file.mimetype
    })) : [];

    const newRequest = new Request({
      title,
      description,
      subDivision,
      priority: priority || 'Medium',
      dueDate,
      notes: notes || '',
      attachments,
      requester: req.user._id,
      requesterDivision: req.user.division
    });

    await newRequest.save();
    await newRequest.populate('requester', 'name email division');

    res.status(201).json(newRequest);
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/requests/:id
// @desc    Update request
// @access  Private
router.put('/:id', auth, upload.array('attachments', 5), async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if user has access
    if (req.user.role !== 'admin' && request.requester.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { title, description, subDivision, priority, status, dueDate, notes, assignedTo } = req.body;

    if (title) request.title = title;
    if (description) request.description = description;
    if (subDivision) request.subDivision = subDivision;
    if (priority) request.priority = priority;
    if (status && req.user.role === 'admin') request.status = status;
    if (dueDate) request.dueDate = dueDate;
    if (notes !== undefined) request.notes = notes;
    if (assignedTo && req.user.role === 'admin') request.assignedTo = assignedTo;

    // Handle new attachments
    if (req.files && req.files.length > 0) {
      const newAttachments = req.files.map(file => ({
        filename: file.originalname,
        path: file.path,
        mimetype: file.mimetype
      }));
      request.attachments = [...request.attachments, ...newAttachments];
    }

    await request.save();
    await request.populate('requester', 'name email division');

    res.json(request);
  } catch (error) {
    console.error('Update request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/requests/:id
// @desc    Delete request
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Check if user has access
    if (req.user.role !== 'admin' && request.requester.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Delete attached files
    request.attachments.forEach(attachment => {
      if (fs.existsSync(attachment.path)) {
        fs.unlinkSync(attachment.path);
      }
    });

    await request.deleteOne();

    res.json({ message: 'Request deleted successfully' });
  } catch (error) {
    console.error('Delete request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
