
const mongoose = require('mongoose');

const wardMemberSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    wardNumber: {
        type: Number,
        required: true,
        unique: true
    },
    designation: {
        type: String,
        default: 'Ward Member'
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    photo: {
        type: String
    },
    wardArea: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('WardMember', wardMemberSchema);
