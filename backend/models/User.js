
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: ['citizen', 'admin', 'wardMember'],
        default: 'citizen'
    },
    wardNumber: {
        type: Number
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
