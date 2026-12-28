const express = require("express");
const { registerResident, loginResident } = require("../controllers/authController");
const { validateRegistration } = require("../middleware/validate");

const router = express.Router();

router.post("/register", validateRegistration, registerResident);
router.post("/login", loginResident);

module.exports = router;
