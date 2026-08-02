const express = require("express");
const {
    addInvestment,
    getInvestments,
    getInvestmentById,
    updateInvestment,
    deleteInvestment
} = require("../controllers/investmentController");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, addInvestment);
router.get("/", auth, getInvestments);
router.get("/:id", auth, getInvestmentById);
router.put("/:id", auth, updateInvestment);
router.delete("/:id", auth, deleteInvestment);

module.exports = router;