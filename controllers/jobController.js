const Job = require('../models/Job');

// @desc    Get all jobs (with filtering & pagination)
// @route   GET /api/v1/jobs
// @access  Public
exports.getJobs = async (req, res, next) => {
    try {
        let query;

        // Copy req.query
        const reqQuery = { ...req.query };

        // Fields to exclude from normal matching
        const removeFields = ['select', 'sort', 'page', 'limit'];

        // Loop over removeFields and delete them from reqQuery
        removeFields.forEach(param => delete reqQuery[param]);

        // Create query string
        let queryStr = JSON.stringify(reqQuery);

        // Create operators ($gt, $gte, etc)
        queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);
        
        let parsedQuery = JSON.parse(queryStr);
        // Only return jobs that are not soft deleted
        parsedQuery.isDeleted = false;

        // Finding resource
        query = Job.find(parsedQuery);

        // Select Fields
        if (req.query.select) {
            const fields = req.query.select.split(',').join(' ');
            query = query.select(fields);
        }

        // Sort
        if (req.query.sort) {
            const sortBy = req.query.sort.split(',').join(' ');
            query = query.sort(sortBy);
        } else {
            query = query.sort('-createdAt');
        }

        // Pagination
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        const total = await Job.countDocuments(parsedQuery);

        query = query.skip(startIndex).limit(limit);

        // Executing query
        const jobs = await query;

        // Pagination result
        const pagination = {};

        if (endIndex < total) {
            pagination.next = {
                page: page + 1,
                limit
            };
        }

        if (startIndex > 0) {
            pagination.prev = {
                page: page - 1,
                limit
            };
        }

        res.status(200).json({
            success: true,
            count: jobs.length,
            pagination,
            data: jobs
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single job
// @route   GET /api/v1/jobs/:id
// @access  Public
exports.getJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job || job.isDeleted) {
            return res.status(404).json({ success: false, error: 'Job not found' });
        }

        res.status(200).json({
            success: true,
            data: job
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Create new job
// @route   POST /api/v1/jobs
// @access  Private (Employer)
exports.createJob = async (req, res, next) => {
    try {
        // Add user to req.body
        req.body.employer = req.user.id;

        const job = await Job.create(req.body);

        res.status(201).json({
            success: true,
            data: job
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Update job
// @route   PUT /api/v1/jobs/:id
// @access  Private (Employer)
exports.updateJob = async (req, res, next) => {
    try {
        let job = await Job.findById(req.params.id);

        if (!job || job.isDeleted) {
            return res.status(404).json({ success: false, error: 'Job not found' });
        }

        // Make sure user is job owner or admin
        if (job.employer.toString() !== req.user.id && req.user.role !== 'Admin') {
            return res.status(403).json({ success: false, error: 'Not authorized to update this job' });
        }

        job = await Job.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: job
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Delete job (Soft delete)
// @route   DELETE /api/v1/jobs/:id
// @access  Private (Employer)
exports.deleteJob = async (req, res, next) => {
    try {
        let job = await Job.findById(req.params.id);

        if (!job || job.isDeleted) {
             return res.status(404).json({ success: false, error: 'Job not found' });
        }

        // Make sure user is job owner or admin
        if (job.employer.toString() !== req.user.id && req.user.role !== 'Admin') {
            return res.status(403).json({ success: false, error: 'Not authorized to delete this job' });
        }

        // Soft delete
        job.isDeleted = true;
        await job.save();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (err) {
        next(err);
    }
};
