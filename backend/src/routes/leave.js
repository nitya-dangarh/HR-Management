const express = require('express');
const router = express.Router();
const {
  getLeaves,
  getLeave,
  createLeave,
  updateLeave,
  approveLeave,
} = require('../controllers/leaveController');
const { protect, authorize } = require('../middleware/auth');

router
  .route('/')
  .get(protect, getLeaves)
  .post(protect, createLeave);

router
  .route('/:id')
  .get(protect, getLeave)
  .put(protect, updateLeave);

router
  .route('/:id/approve')
  .put(protect, authorize('admin', 'hr', 'manager'), approveLeave);

module.exports = router;

