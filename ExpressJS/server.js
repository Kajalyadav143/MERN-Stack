const express = require("express");
//Initailize express
const app = express();

//Basic Route
app.get("/", (req, res) => {
  res.send("Hello from Express");
});

//About us
app.get("/about", (req, res) => {
  res.send("About us page");
});

//Contact us
app.get("/contact", (req, res) => {
  res.send("For any help contact us");
});
//Signup Route
app.post("/register", (req, res) => {
  res.send("Regsiter Route");
});

//Start the server
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
