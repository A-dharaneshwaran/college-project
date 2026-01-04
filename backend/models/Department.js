const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    code: {
        type: String,
        required: true,
        unique: true,
        uppercase: true
    },
    description: String,
    hod: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User' // Faculty member who is HOD
    },
    hodMessage: String,
    bannerImage: String,
    labs: [{
        name: String,
        description: String,
        image: String
    }],
    syllabus: [{
        semester: Number,
        fileUrl: String,
        title: String
    }],
    achievements: [String]
}, { timestamps: true });

module.exports = mongoose.model('Department', departmentSchema);
