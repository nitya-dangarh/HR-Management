const express = require('express');
const router = express.Router();
const {
  getAttendance,
  getAttendanceRecord,
  checkIn,
  checkOut,
  createAttendance,
  updateAttendance,
} = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/auth');

router.post('/checkin', protect, checkIn);
router.post('/checkout', protect, checkOut);

router
  .route('/')
  .get(protect, getAttendance)
  .post(protect, authorize('admin', 'hr'), createAttendance);

router
  .route('/:id')
  .get(protect, getAttendanceRecord)
  .put(protect, authorize('admin', 'hr'), updateAttendance);

module.exports = router;

