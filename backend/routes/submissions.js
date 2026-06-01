const express = require('express');
const router = express.Router();
const {
  createSubmission,
  getSubmissions,
  getSubmissionDetails,
  deleteSubmission,
  exportCSV,
  getAnalytics
} = require('../controllers/submissionController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Public volunteer registration endpoint (with Multer file upload binder)
router.post('/', upload.single('resume'), createSubmission);

// Protected admin metrics & aggregations
router.get('/analytics/dashboard', protect, getAnalytics);

// Protected CSV export
router.get('/export/csv', protect, exportCSV);

// Protected submission operations
router.get('/', protect, getSubmissions);
router.get('/:id', protect, getSubmissionDetails);
router.delete('/:id', protect, deleteSubmission);

module.exports = router;
