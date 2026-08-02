const express = require("express");
const { signUp, login } = require("../controllers/userController");

const auth = require("../middleware/auth");

const router = express.Router();

router.post("/signup", signUp);
router.post("/login", login);

router.get("/profile", auth, (req, res) => {
    res.status(200).json({
        success: true,
        user: req.user
    });
});

module.exports = router;