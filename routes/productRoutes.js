const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const productController = require("../controllers/productController");

// All Products
router.get("/", auth, productController.getProducts);

// My Products
router.get("/my", auth, productController.getMyProducts);

// Add Product Form
router.get("/add", auth, productController.productForm);

// Save Product
router.post("/add", auth, productController.createProduct);

// Edit Form
router.get("/edit/:id", auth, productController.editForm);

// Update Product
router.post("/update/:id", auth, productController.updateProduct);

// Delete Product
router.get("/delete/:id", auth, productController.deleteProduct);

module.exports = router;