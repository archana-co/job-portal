const Application = require('../models/Application');
const Job = require('../models/Job');

// @desc    Apply for a job
// @route   POST /api/v1/jobs/:jobId/applications
// @access  Private (Job Seeker)
exports.applyForJob = async (req, res, next) => {
    try {
        req.body.job = req.params.jobId;
        req.body.applicant = req.user.id;

        const job = await Job.findById(req.params.jobId);

        if (!job || job.isDeleted) {
            return res.status(404).json({ success: false, error: 'Job not found' });
        }

        // Check if user already applied
        const existingApplication = await Application.findOne({
            job: req.params.jobId,
            applicant: req.user.id
        });

        if (existingApplication) {
            return res.status(400).json({ success: false, error: 'You have already applied for this job' });
        }

        const application = await Application.create(req.body);

        res.status(201).json({
            success: true,
            data: application
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get my applications
// @route   GET /api/v1/applications/me
// @access  Private (Job Seeker)
exports.getMyApplications = async (req, res, next) => {
    try {
        const applications = await Application.find({ applicant: req.user.id }).populate({
            path: 'job',
            select: 'title companyName location salary'
        });

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get applications for a job
// @route   GET /api/v1/jobs/:jobId/applications
// @access  Private (Employer)
exports.getJobApplications = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.jobId);

        if (!job || job.isDeleted) {
             return res.status(404).json({ success: false, error: 'Job not found' });
        }

        // Make sure user is job owner
        if (job.employer.toString() !== req.user.id && req.user.role !== 'Admin') {
            return res.status(403).json({ success: false, error: 'Not authorized to view these applications' });
        }

        const applications = await Application.find({ job: req.params.jobId }).populate({
            path: 'applicant',
            select: 'name email skills education experience resumeUrl'
        });

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Update application status
// @route   PUT /api/v1/applications/:id
// @access  Private (Employer)
exports.updateApplicationStatus = async (req, res, next) => {
    try {
        let application = await Application.findById(req.params.id).populate('job');

        if (!application) {
            return res.status(404).json({ success: false, error: 'Application not found' });
        }

        // Make sure user is job owner
        if (application.job.employer.toString() !== req.user.id && req.user.role !== 'Admin') {
            return res.status(403).json({ success: false, error: 'Not authorized to update this application' });
        }

        // Only allow status updates
        application.status = req.body.status;
        await application.save();

        res.status(200).json({
            success: true,
            data: application
        });
    } catch (err) {
        next(err);
    }
};
