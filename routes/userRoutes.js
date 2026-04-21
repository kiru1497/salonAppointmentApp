const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

// Public routes
router.post("/signup", userController.signup);
router.post("/login", userController.login);

// Protected route (example)
router.get("/me", authMiddleware, userController.getMe);

module.exports = router;
