
const Issue = require('../models/Issue');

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

// Get all issues
const getAllIssues = async (req, res) => {
    try {
        const issues = await Issue.find()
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
