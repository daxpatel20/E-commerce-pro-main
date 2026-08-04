const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const admin = require("../middleware/admin");

const categoryController = require("../controllers/categoryController");

// Category List
router.get("/", auth, categoryController.getCategories);

// Add Category
router.post("/add", auth, admin, categoryController.createCategory);

// Update Category
router.post("/update/:id", auth, admin, categoryController.updateCategory);

// Delete Category
router.get("/delete/:id", auth, admin, categoryController.deleteCategory);

module.exports = router;