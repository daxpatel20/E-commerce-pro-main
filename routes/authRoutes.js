const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");

const auth = require("../middleware/auth");

// Login Page
router.get("/login", authController.loginPage);

// Register Page
router.get("/register", authController.registerPage);

// Register User
router.post("/register", authController.register);

// Login User
router.post("/login", authController.login);

// Logout
router.get("/logout", auth, authController.logout);

module.exports = router;