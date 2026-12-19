const Application = require("../models/Application");

// Get all applications
const getApplications = async (req, res) => {
    try {
        const applications = await Application.find().sort({ createdAt: -1 });
        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new application
const createApplication = async (req, res) => {
    try {
        const { company, role, location, status, appliedDate } = req.body;

        if (!company || !company.trim() || !role || !role.trim()) {
            return res.status(400).json({
                message: "Company and role are required."
            });
        }

        const application = await Application.create({
            company,
            role,
            location,
            status,
            appliedDate
        });

        res.status(201).json(application);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update an application
const updateApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found."
            });
        }

        res.status(200).json(application);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete an application
const deleteApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndDelete(req.params.id);

        if (!application) {
            return res.status(404).json({
                message: "Application not found."
            });
        }

        res.status(200).json({
            message: "Application deleted successfully."
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getApplications,
    createApplication,
    updateApplication,
    deleteApplication
};

