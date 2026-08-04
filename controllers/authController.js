const User = require("../models/User");
const createToken = require("../config/auth");

// Register Page
exports.registerPage = (req, res) => {
    res.render("register");
};

// Login Page
exports.loginPage = (req, res) => {
    res.render("login");
};

// Register User
exports.register = async (req, res) => {
    try {

        const { username, email, password, role } = req.body;

        const userExist = await User.findOne({ email });

        if (userExist) {
            return res.send("Email already registered");
        }

        await User.create({
            username,
            email,
            password,
            role: role || "user"
        });

        res.redirect("/login");

    } catch (err) {

        console.log(err);

        res.send("Registration Failed");

    }
};

// Login User
exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.send("Invalid Email");
        }

        const match = await user.comparePassword(password);

        if (!match) {
            return res.send("Invalid Password");
        }

        const token = createToken(user);

        res.cookie("token", token, {
            httpOnly: true
        });

        res.redirect("/products");

    } catch (err) {

        console.log(err);

        res.send("Login Failed");

    }

};

// Logout
exports.logout = (req, res) => {

    res.clearCookie("token");

    res.redirect("/login");

};