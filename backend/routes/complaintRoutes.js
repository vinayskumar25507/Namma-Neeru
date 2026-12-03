const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus,
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('resident'), createComplaint);
router.get('/my', protect, authorize('resident'), getMyComplaints);

router.get('/', protect, authorize('admin'), getAllComplaints);
router.patch('/:id', protect, authorize('admin'), updateComplaintStatus);

module.exports = router;
