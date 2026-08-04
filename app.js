const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const methodOverride = require("method-override");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const userInfo = require("./middleware/userInfo");

const app = express();

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());

app.use(cookieParser());

app.use(userInfo);

app.use(methodOverride("_method"));

app.use("/",authRoutes);
app.use("/products",productRoutes);
app.use("/categories",categoryRoutes);

app.get("/",(req,res)=>{
    res.redirect("/login");
});

module.exports=app;