
const express = require('express');
const router = express.Router();

const {
    addWardMember,
    createWardMember,
    getAnnouncements,
    createAnnouncement,
    getDashboardStats
} = require('../controller/managementController');

const { protect, authorizeRoles } = require('../middleware/auth');

// Ward Members
router.get('/ward-members', addWardMember);

router.post(
    '/ward-members',
    protect,
    authorizeRoles('admin'),
    createWardMember
);

// Announcements
router.get('/announcements', getAnnouncements);

router.post(
    '/announcements',
    protect,
    authorizeRoles('admin'),
    createAnnouncement
);

// Dashboard Statistics
router.get(
    '/dashboard',
    protect,
    authorizeRoles('admin', 'wardMember'),
    getDashboardStats
);

module.exports = router;
