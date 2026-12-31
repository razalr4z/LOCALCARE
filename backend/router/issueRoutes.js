
const express = require('express');
const router = express.Router();

const {
    createIssue,
    getAllIssues,
    getMyIssues,
    getIssueById,
    updateIssueStatus
} = require('../controller/issueController');

const { protect, authorizeRoles } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Create a new issue (Citizen)
router.post(
    '/',
    protect,
    authorizeRoles('citizen'),
    upload.single('photo'),
    createIssue
);

// Get all issues (Admin and Ward Member)
router.get(
    '/',
    protect,
    authorizeRoles('admin', 'wardMember'),
    getAllIssues
);

// Get logged-in citizen's issues
router.get(
    '/my-issues',
    protect,
    authorizeRoles('citizen'),
    getMyIssues
);

// Get a single issue
router.get(
    '/:id',
    protect,
    getIssueById
);

// Update issue status (Admin or Ward Member)
router.patch(
    '/:id/status',
    protect,
    authorizeRoles('admin', 'wardMember'),
    updateIssueStatus
);

module.exports = router;
