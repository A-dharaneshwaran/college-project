const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    batch: {
        type: Number,
        required: true
    },
    degree: String,
    currentCompany: String,
    designation: String,
    linkedIn: String,
    successStory: String,
    isVerified: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('Alumni', alumniSchema);
