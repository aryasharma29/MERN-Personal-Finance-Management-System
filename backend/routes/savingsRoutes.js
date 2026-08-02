const express = require("express");
const {
    addSaving,
    getSavings,
    getSavingById,
    updateSaving,
    deleteSaving
} = require("../controllers/savingsController");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, addSaving);
router.get("/", auth, getSavings);
router.get("/:id", auth, getSavingById);
router.put("/:id", auth, updateSaving);
router.delete("/:id", auth, deleteSaving);

module.exports = router;