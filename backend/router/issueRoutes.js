
const express = require('express');
const router = express.Router();

const {
    createIssue,
    getAllIssues,
    getIssueById,
    updateIssueStatus
} = require('../controller/issueController');

const { protect, authorizeRoles } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Create a new issue
router.post(
    '/',
    protect,
    upload.single('photo'),
    createIssue
);

// Get all issues
router.get('/', getAllIssues);

// Get a single issue
router.get('/:id', getIssueById);

// Update issue status (Admin or Ward Member)
router.patch(
    '/:id/status',
    protect,
    authorizeRoles('admin', 'wardMember'),
    updateIssueStatus
);

module.exports = router;
