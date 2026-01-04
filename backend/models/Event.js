const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    date: {
        type: Date,
        required: true
    },
    location: String,
    image: String,
    category: {
        type: String,
        enum: ['workshop', 'hackathon', 'cultural', 'sports', 'seminar'],
        default: 'seminar'
    },
    registrationLink: String
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
