const errorHandler = require("./middlewares/errorHandler");
const express = require("express");
const app = express();
const path = require("path");
const passport = require("passport"); //passport is used to authenticate users
const passportConfig = require("./config/passport");
const session = require("express-session");
const { MongoStore } = require("connect-mongo"); //connect-mongo is used to store session data in MongoDB
const methodOverride = require("method-override");
const User = require("./models/User");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");
require("dotenv").config();

//!Port
const port = process.env.PORT || 3001;

//!Middleware:passing form data
app.use(express.urlencoded({ extended: true })); //--this helps to get form data in console
//!Session middleware
app.use(
  session({
    secret: "keyboard cat",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URL,
      collectionName: "sessions",
    }),
  }),
);
//!Method override middleware
app.use(methodOverride("_method"));
//!Passport configuration
passportConfig(passport); //this will configure passport with the local strategy
app.use(express.static(path.join(__dirname, "public")));
app.use(passport.initialize());
app.use(passport.session());

app.use("/auth", authRoutes); //this will prefix all auth routes
app.use("/user", userRoutes); //this will prefix all routes in userRoutes with /user
app.use("/posts", postRoutes); //this will prefix all routes in postRoutes with /post
app.use("/", commentRoutes);
app.use(errorHandler);
app.get("/", (req, res) => {
  res.render("home", {
    title: "Home",
    user: req.user,
    error: "",
  });
});

//!EJS
app.set("view engine", "ejs");
//error handler

//!Start server
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });
