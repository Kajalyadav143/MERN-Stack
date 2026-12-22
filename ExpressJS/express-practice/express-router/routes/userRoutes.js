const express = require("express");

//Express Router
const userRouter = express.Router();

//Export router
module.exports = userRouter;
//Static mock data
const users = [
  { id: 1, username: "alice", role: "usser" },
  { id: 2, username: "Bob", role: "admsin" },
];
//USER Routes
userRouter.get("/", (req, res) => {
  res.json(users);
});
userRouter.get("/:id", (req, res) => {
  res.json({ message: `Get user with id ${req.params.id}` });
});
userRouter.post("/", (req, res) => {
  res.json({ message: `User created` });
});
userRouter.put("/:id", (req, res) => {
  res.json({ message: `User Updated` });
});
userRouter.delete("/:id", (req, res) => {
  res.json({ message: `User deleted` });
});
