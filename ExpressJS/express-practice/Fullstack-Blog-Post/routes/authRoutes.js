const express = require("express");
const authRoutes = express.Router();

const {
  getLogin,
  login,
  register,
  getRegister,
  logout,
} = require("../controllers/authController");
//!Render login page
authRoutes.get("/login", getLogin);
//!Main logic for user login
authRoutes.post("/login", login);
//!Render register page
authRoutes.get("/register", getRegister);
//!Main logic for user registeration
authRoutes.post("/register", register);
//!Logout route
authRoutes.get("/logout", logout);
//!Home route
//userRoutes.get("/", getHome);
module.exports = authRoutes;
