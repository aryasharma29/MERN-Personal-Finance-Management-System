const mongoose = require("mongoose");

const investmentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    investmentName: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    investmentType: {
        type: String,
        required: true
    },
    purchaseDate: {
        type: Date,
        required: true
    },
    currentValue: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Investment", investmentSchema);