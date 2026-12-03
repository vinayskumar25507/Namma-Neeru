const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllRequests,
  getOperators,
  toggleVerifyOperator,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect, authorize('admin'));

router.get('/stats', getDashboardStats);
router.get('/requests', getAllRequests);
router.get('/operators', getOperators);
router.patch('/operators/:id/verify', toggleVerifyOperator);

module.exports = router;
