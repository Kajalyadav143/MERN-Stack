const express = require("express");

//!Initialize express
const app = express();

//----ROUTES HERE-----
//!Home route
app.get("/", (req, res) => {
  res.send("Welcome to my Mini Express Store!");
});

//!Products Route
// app.get("/products", (req, res) => {
//   res.send("Here are our amazing products");
// });

//!Contact Route
app.get("/contact", (req, res) => {
  res.send("Contact us on @gmail.cm");
});

//!Search Route
app.get("/products/search", (req, res) => {
  console.log(req.query);
  res.send("Query string demo");
});

//!Start the Server
app.listen(2000, () => {
  console.log("Server is up and running http://localhost:2000");
});
