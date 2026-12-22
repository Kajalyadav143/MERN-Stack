const express = require("express");
const {
  getPostForm,
  createPost,
  getAllPosts,
  getPostById,
  getEditPostForm,
  updatePost,
} = require("../controllers/postControllers");
const upload = require("../config/multer");
const postRoutes = express.Router();
const { ensureAuthenticated } = require("../middlewares/auth");
//get post form
postRoutes.get("/add", getPostForm);
//add Post
postRoutes.post(
  "/add",
  ensureAuthenticated,
  upload.array("images", 5),
  createPost,
);

//get all posts
postRoutes.get("/", getAllPosts);

//get post by id
postRoutes.get("/:id", getPostById);
postRoutes.get("/:id/edit", getEditPostForm);
postRoutes.put(
  "/:id",
  ensureAuthenticated,
  upload.array("images", 5),
  updatePost,
);

module.exports = postRoutes;
