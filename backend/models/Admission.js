const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
    studentName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: String,
    course: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    documents: [{
        name: String,
        url: String
    }],
    address: String,
    dateOfBirth: Date,
    fatherName: String,
    marks10th: Number,
    marks12th: Number,
    applicationDate: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('Admission', admissionSchema);
