const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: String,
    category: {
        type: String,
        enum: ['general', 'exam', 'admission', 'holiday', 'placement'],
        default: 'general'
    },
    attachments: [{
        name: String,
        url: String
    }],
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    isImportant: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('Notice', noticeSchema);
