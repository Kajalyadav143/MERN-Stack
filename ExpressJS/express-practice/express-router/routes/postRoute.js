const express = require("express");

//Express Router
const postRouter = express.Router();

//Export router
module.exports = postRouter;

const posts = [
  { id: 1, title: "Hello Express" },
  { id: 2, username: "Router Magic" },
];
//POST Routes
postRouter.get("/", (req, res) => {
  res.json(posts);
});
postRouter.get("/:id", (req, res) => {
  res.json({ message: `POst Details` });
});
postRouter.put("/:id", (req, res) => {
  res.json({ message: `POst updated` });
});
postRouter.delete("/:id", (req, res) => {
  res.json({ message: `POst deleted` });
});
