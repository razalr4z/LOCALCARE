
const WardMember = require('../models/WardMember');
const Announcement = require('../models/Announcement');

// Add Ward Member
const addWardMember = async (req, res) => {
    try {
        const {
            name,
            wardNumber,
            designation,
            phone,
            email,
            wardArea
        } = req.body;

        if (!name || !wardNumber || !phone || !email || !wardArea) {
            return res.status(400).json({
                message: 'Please fill all required fields'
            });
        }

        const existingMember = await WardMember.findOne({
            wardNumber
        });

        if (existingMember) {
            return res.status(400).json({
                message: 'A ward member already exists for this ward'
            });
        }

        const member = await WardMember.create({
            name,
            wardNumber,
            designation,
            phone,
            email,
            wardArea,
            photo: req.file ? `/uploads/${req.file.filename}` : null
        });

        res.status(201).json({
            message: 'Ward member added successfully',
            data: member
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to add ward member',
            error: error.message
        });
    }
};

// Get all Ward Members
const getWardMembers = async (req, res) => {
    try {
        const members = await WardMember.find()
            .sort({ wardNumber: 1 });

        res.status(200).json({
            count: members.length,
            data: members
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch ward members',
            error: error.message
        });
    }
};

// Delete Ward Member
const deleteWardMember = async (req, res) => {
    try {
        const member = await WardMember.findByIdAndDelete(
            req.params.id
        );

        if (!member) {
            return res.status(404).json({
                message: 'Ward member not found'
            });
        }

        res.status(200).json({
            message: 'Ward member deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete ward member',
            error: error.message
        });
    }
};

// Create Announcement
const createAnnouncement = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: 'Title and description are required'
            });
        }

        const announcement = await Announcement.create({
            title,
            description,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: 'Announcement published successfully',
            data: announcement
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to create announcement',
            error: error.message
        });
    }
};

// Get all Announcements
const getAnnouncements = async (req, res) => {
    try {
        const announcements = await Announcement.find()
            .populate('createdBy', 'name')
            .sort({ date: -1 });

        res.status(200).json({
            count: announcements.length,
            data: announcements
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch announcements',
            error: error.message
        });
    }
};

// Delete Announcement
const deleteAnnouncement = async (req, res) => {
    try {
        const announcement = await Announcement.findByIdAndDelete(
            req.params.id
        );

        if (!announcement) {
            return res.status(404).json({
                message: 'Announcement not found'
            });
        }

        res.status(200).json({
            message: 'Announcement deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete announcement',
            error: error.message
        });
    }
};

module.exports = {
    addWardMember,
    getWardMembers,
    deleteWardMember,
    createAnnouncement,
    getAnnouncements,
    deleteAnnouncement
};
