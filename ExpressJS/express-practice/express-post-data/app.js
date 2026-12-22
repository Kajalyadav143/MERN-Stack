const express = require("express");

const app = express();

//Making post request
//clients:postman/browser/mobile/thunder clients
//req.body- contains data a user is sending into our sever for processing
//Pass incoming data from a user/client
app.use(express.json());
app.post("/books", (req, res) => {
  res.json({ message: "Book added sucessfully" });
});
app.listen(2000, () => {
  console.log("Server is up and running http://localhost:2000");
});
