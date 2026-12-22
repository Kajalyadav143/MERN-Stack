const express = require("express");

//!Initialize express
const app = express();

//!Get all books
// app.get("/books", (req, res) => {
//   res.send("Get all books");
// });

//!Post new  books
// app.post("/books", (req, res) => {
//   res.send("Post a new books");
// });

//!Delete all books
// app.delete("/books", (req, res) => {
//   res.send("Delete All new books");
// });
// we can do route chaining like below so comment above
//---ROUTE CHAINING---
//!Route for /books
app
  .route("/books")
  .get((req, res) => {
    res.send("Get all books");
  })
  .post((req, res) => {
    res.send("Post a new books");
  })
  .delete((req, res) => {
    res.send("Delete All new books");
  });

//!Get a single books
// app.get("/books/:id", (req, res) => {
//   res.send("Get a single book", req.params.id);
// });

//!Update a books
// app.put("/books/:id", (req, res) => {
//   res.send("PUT:Update a book");
// });
//!Delete a books
// app.delete("/books/:id", (req, res) => {
//   res.send("DELETE:Delete a book");
// });
//!Route for /books/:id
app
  .route("/books/:id")
  .get((req, res) => {
    res.send(`Get a single book-${req.params.id}`);
  })
  .put((req, res) => {
    res.send("PUT:Update a book");
  })
  .delete((req, res) => {
    res.send("PUT:Update a book");
  });
//!Start the Server
app.listen(2000, () => {
  console.log("Server is up and running http://localhost:2000");
});
