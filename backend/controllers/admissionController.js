const Admission = require('../models/Admission');

const submitApplication = async (req, res) => {
    try {
        const application = new Admission(req.body);
        await application.save();
        res.status(201).json({ message: 'Application submitted successfully', id: application._id });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getApplications = async (req, res) => {
    try {
        const applications = await Admission.find().sort({ createdAt: -1 });
        res.json(applications);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const application = await Admission.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json(application);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = { submitApplication, getApplications, updateStatus };
