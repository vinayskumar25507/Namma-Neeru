const express = require('express');
const router = express.Router();
const {
  createRequest,
  getMyRequests,
  cancelRequest,
  getOperatorRequests,
  acceptRequest,
  markDelivered,
} = require('../controllers/requestController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('resident'), createRequest);
router.get('/my', protect, authorize('resident'), getMyRequests);
router.patch('/:id/cancel', protect, authorize('resident'), cancelRequest);

router.get('/operator', protect, authorize('operator'), getOperatorRequests);
router.patch('/:id/accept', protect, authorize('operator'), acceptRequest);
router.patch('/:id/deliver', protect, authorize('operator'), markDelivered);

module.exports = router;
