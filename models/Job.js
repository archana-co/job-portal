const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a job title'],
        trim: true,
        maxlength: [100, 'Title can not be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [1000, 'Description can not be more than 1000 characters']
    },
    skillsRequired: {
        type: [String],
        required: [true, 'Please add required skills']
    },
    tags: {
        type: [String],
        default: []
    },
    salary: {
        min: {
            type: Number,
            required: [true, 'Please add a minimum salary']
        },
        max: {
            type: Number,
            required: [true, 'Please add a maximum salary']
        },
        currency: {
            type: String,
            default: 'USD'
        }
    },
    employmentType: {
        type: String,
        required: [true, 'Please add an employment type'],
        enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance']
    },
    experienceLevel: {
        type: String,
        required: [true, 'Please add an experience level'],
        enum: ['Entry', 'Mid', 'Senior', 'Executive']
    },
    deadline: {
        type: Date,
        required: [true, 'Please add a deadline']
    },
    location: {
        type: String,
        required: [true, 'Please add a location']
    },
    employer: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    isDeleted: {
        type: Boolean,
        default: false // For soft delete
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Job', JobSchema);
