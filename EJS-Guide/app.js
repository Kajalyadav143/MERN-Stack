const { log } = require("console");
const express = require("express");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
//instance express
const app = express();

//set EJS the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//Use Express ejs layouts
app.use(expressLayouts);
app.set("layout", "layout");
//Middlewares
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true })); // Pass data from a form
//Routes
app.get("/", (req, res) => {
  res.render("Home");
});
app.get("/about", (req, res) => {
  res.render("about", {
    title: "About Page",
  });
});
app.get("/variables", (req, res) => {
  res.render("variables", {
    title: "EJS Varibales",
    user: {
      name: "agnes",
      age: 25,
      email: "agnes@gmail.com",
      isActive: true,
    },
  });
});
app.get("/conditional", (req, res) => {
  res.render("conditional", {
    title: "EJS Conditional",
    user: {
      isLoggedIn: false,
      isAdmin: true,
      hasItems: true,
    },
  });
});
app.get("/loops", (req, res) => {
  res.render("loops", {
    title: "EJS Loops",
    fruits: ["Apple", "Banana", "Orange", "Mango", "Grapes"],
  });
});
//Render the contact form
app.get("/contact", (req, res) => {
  res.render("contact", {
    title: "EJS Contact Form",
  });
});
//Logic for data processing
app.post("/contact", (req, res) => {
  console.log("Form submitted", req.body);
  res.render("contact-success", {
    title: "Message Sent",
    formData: req.body,
  });
});
//Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, console.log(`Server is running on the port ${PORT}`));
