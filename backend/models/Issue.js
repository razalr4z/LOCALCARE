
const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
    complaintId: {
        type: String,
        unique: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true,
        select: false
    },
    email: {
        type: String,
        select: false
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: [
            'Road damage',
            'Streetlight problems',
            'Water supply problems',
            'Drainage issues',
            'Waste management',
            'Public toilet issues',
            'Other'
        ],
        required: true
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Urgent'],
        default: 'Medium'
    },
    wardNumber: {
        type: Number,
        required: true
    },
    location: {
        address: {
            type: String,
            required: true
        },
        landmark: String,
        latitude: {
            type: Number,
            required: true
        },
        longitude: {
            type: Number,
            required: true
        }
    },
    photo: {
        type: String
    },
    status: {
        type: String,
        enum: [
            'Pending',
            'Verified',
            'In Progress',
            'Resolved',
            'Rejected'
        ],
        default: 'Pending'
    },
    assignedWardMember: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    resolutionDescription: {
        type: String
    },
    resolutionPhoto: {
        type: String
    },
    reportedDate: {
        type: Date,
        default: Date.now
    },
    resolvedDate: {
        type: Date
    },
    timeline: [{
        status: String,
        note: String,
        by: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        date: {
            type: Date,
            default: Date.now
        }
    }]
}, { timestamps: true });

module.exports = mongoose.model('Issue', issueSchema);
