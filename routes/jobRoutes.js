const express = require('express');
const {
    getJobs,
    getJob,
    createJob,
    updateJob,
    deleteJob
} = require('../controllers/jobController');

const { protect, authorize } = require('../middleware/authMiddleware');

// Include other resource routers
const applicationRouter = require('./applicationRoutes');

const router = express.Router();

// Re-route into other resource routers
router.use('/:jobId/applications', applicationRouter);

router.route('/')
    .get(getJobs)
    .post(protect, authorize('Employer', 'Admin'), createJob);

router.route('/:id')
    .get(getJob)
    .put(protect, authorize('Employer', 'Admin'), updateJob)
    .delete(protect, authorize('Employer', 'Admin'), deleteJob);

module.exports = router;
