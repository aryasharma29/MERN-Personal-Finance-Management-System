const Savings = require("../models/Savings");

const addSaving = async (req, res) => {
    try {
        const { goalName, targetAmount, currentAmount, targetDate } = req.body;

        const saving = await Savings.create({
            user: req.user.id,
            goalName,
            targetAmount,
            currentAmount,
            targetDate
        });

        res.status(201).json({
            success: true,
            message: "Saving goal added successfully",
            saving
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSavings = async (req, res) => {
    try {
        const savings = await Savings.find({
            user: req.user.id
        });

        res.status(200).json({
            success: true,
            savings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSavingById = async (req, res) => {
    try {
        const saving = await Savings.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!saving) {
            return res.status(404).json({
                success: false,
                message: "Saving goal not found"
            });
        }

        res.status(200).json({
            success: true,
            saving
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateSaving = async (req, res) => {
    try {
        const saving = await Savings.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!saving) {
            return res.status(404).json({
                success: false,
                message: "Saving goal not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Saving goal updated successfully",
            saving
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteSaving = async (req, res) => {
    try {
        const saving = await Savings.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!saving) {
            return res.status(404).json({
                success: false,
                message: "Saving goal not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Saving goal deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addSaving,
    getSavings,
    getSavingById,
    updateSaving,
    deleteSaving
};