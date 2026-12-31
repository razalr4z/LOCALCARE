
const Issue = require('../models/Issue');
const crypto = require('crypto');

// Report a new issue
const createIssue = async (req, res) => {
    try {
        const {
            name,
            phone,
            email,
            title,
            description,
            category,
            priority,
            wardNumber,
            address,
            landmark,
            latitude,
            longitude
        } = req.body;

        if (
            !name || !phone || !title || !description ||
            !category || !wardNumber || !address ||
            latitude === undefined || longitude === undefined
        ) {
            return res.status(400).json({
                message: 'Please provide all required issue details'
            });
        }

        const issue = await Issue.create({
            complaintId: `LC-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
            userId: req.user.id,
            name,
            phone,
            email,
            title,
            description,
            category,
            priority,
            wardNumber,
            location: {
                address,
                landmark,
                latitude,
                longitude
            },
            photo: req.file ? `/uploads/${req.file.filename}` : null,
            timeline: [{
                status: 'Pending',
                note: 'Issue reported successfully',
                by: req.user.id
            }]
        });

        res.status(201).json({
            message: 'Issue reported successfully',
            data: issue
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to report issue',
            error: error.message
        });
    }
};


// Get all issues (Admin and Ward Member)
const getAllIssues = async (req, res) => {
    try {
        let filter = {};

        if (req.user.role === 'wardMember') {
            filter.wardNumber = req.user.wardNumber;
        }

        const issues = await Issue.find(filter)
            .populate('userId', 'name email')
            .populate('assignedWardMember', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: issues.length,
            data: issues
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch issues',
            error: error.message
        });
    }
};


// Get logged-in citizen's issues
const getMyIssues = async (req, res) => {
    try {
        const issues = await Issue.find({
            userId: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            count: issues.length,
            data: issues
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch your issues',
            error: error.message
        });
    }
};


// Get a single issue
const getIssueById = async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id)
            .populate('userId', 'name email')
            .populate('assignedWardMember', 'name email')
            .populate('timeline.by', 'name role');

        if (!issue) {
            return res.status(404).json({
                message: 'Issue not found'
            });
        }

        // Citizen can only view their own issue
        if (
            req.user.role === 'citizen' &&
            issue.userId._id.toString() !== req.user.id.toString()
        ) {
            return res.status(403).json({
                message: 'You cannot view this issue'
            });
        }

        // Ward member can only view issues in their ward
        if (
            req.user.role === 'wardMember' &&
            Number(req.user.wardNumber) !== Number(issue.wardNumber)
        ) {
            return res.status(403).json({
                message: 'You cannot view issues from another ward'
            });
        }

        res.status(200).json({
            data: issue
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch issue',
            error: error.message
        });
    }
};


// Update issue status
const updateIssueStatus = async (req, res) => {
    try {
        const { status, note } = req.body;

        const allowedStatuses = [
            'Pending',
            'Verified',
            'In Progress',
            'Resolved',
            'Rejected'
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid issue status'
            });
        }

        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: 'Issue not found'
            });
        }

        // Only admin or ward member can update status
        if (!['admin', 'wardMember'].includes(req.user.role)) {
            return res.status(403).json({
                message: 'You are not authorized to update issue status'
            });
        }

        // Ward members can only update issues in their own ward
        if (
            req.user.role === 'wardMember' &&
            Number(req.user.wardNumber) !== Number(issue.wardNumber)
        ) {
            return res.status(403).json({
                message: 'You cannot update issues from another ward'
            });
        }

        issue.status = status;

        if (status === 'Resolved') {
            issue.resolvedDate = new Date();
            issue.resolutionDescription = note || '';
        } else {
            issue.resolvedDate = undefined;
            issue.resolutionDescription = '';
        }

        issue.timeline.push({
            status,
            note: note || `Status changed to ${status}`,
            by: req.user.id,
            date: new Date()
        });

        await issue.save();

        res.status(200).json({
            message: 'Issue status updated successfully',
            data: issue
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to update issue',
            error: error.message
        });
    }
};


module.exports = {
    createIssue,
    getAllIssues,
    getMyIssues,
    getIssueById,
    updateIssueStatus
};
