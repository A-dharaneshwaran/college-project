const express = require('express');
const { submitApplication, getApplications, updateStatus } = require('../controllers/admissionController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/apply', submitApplication);
router.get('/', protect, authorize('admin'), getApplications);
router.patch('/:id/status', protect, authorize('admin'), updateStatus);

module.exports = router;
