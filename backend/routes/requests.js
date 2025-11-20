const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { body, validationResult } = require('express-validator');
const Request = require('../models/Request');
const { protect } = require('../middleware/auth');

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
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|mp4|mov|avi/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Format file tidak didukung. Gunakan: jpeg, jpg, png, gif, pdf, doc, docx, mp4, mov, avi'));
    }
  },
});

// @route   GET /api/requests
// @desc    Get all requests
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { status, subDivision, priority } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (subDivision) filter.subDivision = subDivision;
    if (priority) filter.priority = priority;

    // If not admin, only show own requests
    if (req.user.role !== 'admin') {
      filter.requester = req.user._id;
    }

    const requests = await Request.find(filter)
      .populate('requester', 'name email division')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// @route   GET /api/requests/:id
// @desc    Get single request
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id)
      .populate('requester', 'name email division')
      .populate('assignedTo', 'name email')
      .populate('notes.author', 'name email');

    if (!request) {
      return res.status(404).json({ 
        success: false, 
        message: 'Request tidak ditemukan' 
      });
    }

    // Check if user has access
    if (req.user.role !== 'admin' && request.requester._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false, 
        message: 'Akses ditolak' 
      });
    }

    res.json({
      success: true,
      data: request,
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// @route   POST /api/requests
// @desc    Create new request
// @access  Private
router.post('/', protect, upload.array('attachments', 5), [
  body('title').trim().notEmpty().withMessage('Judul harus diisi'),
  body('description').trim().notEmpty().withMessage('Deskripsi harus diisi'),
  body('subDivision').isIn(['Content Creator', 'Creative Design', 'Media Production', 'Marketing Strategist']).withMessage('Sub divisi tidak valid'),
  body('deadline').notEmpty().withMessage('Deadline harus diisi'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { title, description, subDivision, priority, deadline } = req.body;

    const attachments = req.files ? req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      path: file.path,
      mimetype: file.mimetype,
      size: file.size,
    })) : [];

    const request = await Request.create({
      title,
      description,
      subDivision,
      priority: priority || 'Medium',
      deadline,
      requester: req.user._id,
      requesterName: req.user.name,
      requesterDivision: req.user.division,
      attachments,
    });

    const populatedRequest = await Request.findById(request._id)
      .populate('requester', 'name email division');

    res.status(201).json({
      success: true,
      data: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// @route   PUT /api/requests/:id
// @desc    Update request
// @access  Private
router.put('/:id', protect, upload.array('attachments', 5), [
  body('title').optional().trim().notEmpty().withMessage('Judul tidak boleh kosong'),
  body('description').optional().trim().notEmpty().withMessage('Deskripsi tidak boleh kosong'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    let request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ 
        success: false, 
        message: 'Request tidak ditemukan' 
      });
    }

    // Check if user has access
    if (req.user.role !== 'admin' && request.requester.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false, 
        message: 'Akses ditolak' 
      });
    }

    const { title, description, subDivision, priority, status, deadline } = req.body;

    // Update fields
    if (title) request.title = title;
    if (description) request.description = description;
    if (subDivision) request.subDivision = subDivision;
    if (priority) request.priority = priority;
    if (status && req.user.role === 'admin') request.status = status;
    if (deadline) request.deadline = deadline;

    // Add new attachments
    if (req.files && req.files.length > 0) {
      const newAttachments = req.files.map(file => ({
        filename: file.filename,
        originalName: file.originalname,
        path: file.path,
        mimetype: file.mimetype,
        size: file.size,
      }));
      request.attachments = [...request.attachments, ...newAttachments];
    }

    await request.save();

    const populatedRequest = await Request.findById(request._id)
      .populate('requester', 'name email division')
      .populate('assignedTo', 'name email');

    res.json({
      success: true,
      data: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// @route   DELETE /api/requests/:id
// @desc    Delete request
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ 
        success: false, 
        message: 'Request tidak ditemukan' 
      });
    }

    // Check if user has access
    if (req.user.role !== 'admin' && request.requester.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false, 
        message: 'Akses ditolak' 
      });
    }

    // Delete attachment files
    request.attachments.forEach(attachment => {
      if (fs.existsSync(attachment.path)) {
        fs.unlinkSync(attachment.path);
      }
    });

    await request.deleteOne();

    res.json({
      success: true,
      message: 'Request berhasil dihapus',
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// @route   POST /api/requests/:id/notes
// @desc    Add note to request
// @access  Private
router.post('/:id/notes', protect, [
  body('text').trim().notEmpty().withMessage('Catatan tidak boleh kosong'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ 
        success: false, 
        message: 'Request tidak ditemukan' 
      });
    }

    request.notes.push({
      text: req.body.text,
      author: req.user._id,
      authorName: req.user.name,
    });

    await request.save();

    const populatedRequest = await Request.findById(request._id)
      .populate('notes.author', 'name email');

    res.json({
      success: true,
      data: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

module.exports = router;
