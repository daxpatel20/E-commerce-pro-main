const Product = require("../models/Product");
const Category = require("../models/Category");

// All Products
exports.getProducts = async (req, res) => {

    const products = await Product.find()
        .populate("category")
        .populate("owner");

    res.render("productList", {
        products,
        user: req.user
    });

};

// My Products
exports.getMyProducts = async (req, res) => {

    const products = await Product.find({
        owner: req.user.id
    })
        .populate("category");

    res.render("myProducts", {
        products,
        user: req.user
    });

};

// Add Form
exports.productForm = async (req, res) => {

    const categories = await Category.find();

    res.render("productForm", {
        categories,
        product: null
    });

};

// Save Product
exports.createProduct = async (req, res) => {

    const { name, description, price, category } = req.body;

    await Product.create({

        name,
        description,
        price,
        category,
        owner: req.user.id

    });

    res.redirect("/products");

};

// Edit Form
exports.editForm = async (req, res) => {

    const product = await Product.findById(req.params.id);

    const categories = await Category.find();

    res.render("productForm", {
        product,
        categories
    });

};

// Update
exports.updateProduct = async (req, res) => {

    await Product.findByIdAndUpdate(req.params.id, req.body);

    res.redirect("/products");

};

// Delete
exports.deleteProduct = async (req, res) => {

    await Product.findByIdAndDelete(req.params.id);

    res.redirect("/products");

};