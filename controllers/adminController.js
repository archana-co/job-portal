const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc    Get all users
// @route   GET /api/v1/admin/users
// @access  Private (Admin)
exports.getUsers = async (req, res, next) => {
    try {
        const users = await User.find();
        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Block or Unblock user
// @route   PUT /api/v1/admin/users/:id/block
// @access  Private (Admin)
exports.toggleBlockUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        user.isBlocked = !user.isBlocked;
        await user.save();

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Delete Job (Hard delete or soft delete for Admin)
// @route   DELETE /api/v1/admin/jobs/:id
// @access  Private (Admin)
exports.deleteJobAdmin = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
             return res.status(404).json({ success: false, error: 'Job not found' });
        }

        // Hard delete
        await Job.findByIdAndDelete(req.params.id);
        // Also delete related applications
        await Application.deleteMany({ job: req.params.id });

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get platform analytics
// @route   GET /api/v1/admin/analytics
// @access  Private (Admin)
exports.getAnalytics = async (req, res, next) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalJobs = await Job.countDocuments();
        const totalApplications = await Application.countDocuments();
        
        // Users by role
        const usersByRole = await User.aggregate([
            { $group: { _id: '$role', count: { $sum: 1 } } }
        ]);

        // Applications by status
        const applicationsByStatus = await Application.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalJobs,
                totalApplications,
                usersByRole,
                applicationsByStatus
            }
        });
    } catch (err) {
        next(err);
    }
};
