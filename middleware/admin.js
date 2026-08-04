const admin = (req, res, next) => {

    if (!req.user) {
        return res.redirect("/login");
    }

    if (req.user.role !== "admin") {
        return res.send("Access Denied! Admin Only.");
    }

    next();

};

module.exports = admin;