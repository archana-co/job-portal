const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
    job: {
        type: mongoose.Schema.ObjectId,
        ref: 'Job',
        required: true
    },
    applicant: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['Applied', 'Shortlisted', 'Rejected', 'Hired'],
        default: 'Applied'
    },
    resumeUrl: {
        type: String,
        // Will fallback to the applicant's default resume if not provided
    },
    coverLetter: {
        type: String
    }
}, {
    timestamps: true
});

// Prevent user from applying to the same job more than once
ApplicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

module.exports = mongoose.model('Application', ApplicationSchema);
