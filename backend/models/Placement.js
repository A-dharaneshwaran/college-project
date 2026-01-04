const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: true
    },
    logo: String,
    industry: String,
    placements: [{
        studentName: String,
        package: String,
        year: Number
    }],
    totalOffers: Number,
    highestPackage: String,
    averagePackage: String,
    year: {
        type: Number,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Placement', placementSchema);
