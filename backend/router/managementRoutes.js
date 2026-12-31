
const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');

const {
    addWardMember,
    getWardMembers,
    deleteWardMember,
    getAnnouncements,
    createAnnouncement,
    deleteAnnouncement
} = require('../controller/managementController');

const { protect, authorizeRoles } = require('../middleware/auth');

// Ward Members
router.get('/ward-members', getWardMembers);

router.post(
    '/ward-members',
    protect,
    authorizeRoles('admin'),
    upload.single('photo'),
    addWardMember
);

router.delete(
    '/ward-members/:id',
    protect,
    authorizeRoles('admin'),
    deleteWardMember
);

// Announcements
router.get('/announcements', getAnnouncements);

router.post(
    '/announcements',
    protect,
    authorizeRoles('admin'),
    createAnnouncement
);

router.delete(
    '/announcements/:id',
    protect,
    authorizeRoles('admin'),
    deleteAnnouncement
);

module.exports = router;
