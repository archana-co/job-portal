const express = require('express');
const {
    applyForJob,
    getMyApplications,
    getJobApplications,
    updateApplicationStatus
} = require('../controllers/applicationController');

const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router({ mergeParams: true });

router.route('/')
    .get(protect, (req, res, next) => {
        if (req.params.jobId) {
            // Re-route to getJobApplications if jobId is present
            authorize('Employer', 'Admin')(req, res, () => getJobApplications(req, res, next));
        } else {
             // Or maybe we just use different routes instead of overloading `/`
             // This is an advanced technique, but let's keep it simple.
             return res.status(400).json({success: false, error: "Invalid route usage"});
        }
    })
    .post(protect, authorize('Job Seeker'), applyForJob);

router.route('/me')
    .get(protect, authorize('Job Seeker'), getMyApplications);

router.route('/:id')
    .put(protect, authorize('Employer', 'Admin'), updateApplicationStatus);

module.exports = router;
