const Category = require("../models/Category");

// List
exports.getCategories = async (req, res) => {

    const categories = await Category.find();

    res.render("categoryList", {
        categories,
        user: req.user
    });

};

// Add
exports.createCategory = async (req, res) => {

    await Category.create({

        name: req.body.name

    });

    res.redirect("/categories");

};

// Update
exports.updateCategory = async (req, res) => {

    await Category.findByIdAndUpdate(
        req.params.id,
        {
            name: req.body.name
        }
    );

    res.redirect("/categories");

};

// Delete
exports.deleteCategory = async (req, res) => {

    await Category.findByIdAndDelete(req.params.id);

    res.redirect("/categories");

};