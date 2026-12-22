const express = require("express");
const {
  getUserProfile,
  getEditProfileForm,
  updateUserProfile,
  deleteUserAccount,
} = require("../controllers/userController");
const upload = require("../config/multer");
const { ensureAuthenticated } = require("../middlewares/auth");
const userRoutes = express.Router();
//!Render profile page
userRoutes.get("/profile", ensureAuthenticated, getUserProfile);

//Render edit profile page
userRoutes.get("/edit", ensureAuthenticated, getEditProfileForm);
userRoutes.get("/delete", ensureAuthenticated, deleteUserAccount);
userRoutes.post(
  "/profile",
  ensureAuthenticated,
  upload.single("profilePicture"),
  updateUserProfile,
);
module.exports = userRoutes;
