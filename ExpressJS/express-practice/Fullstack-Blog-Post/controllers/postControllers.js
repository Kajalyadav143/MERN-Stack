const asyncHandler = require("express-async-handler");
const Post = require("../models/Post");
const FileModel = require("../models/file");
const cloudinary = require("../config/cloudinary");
//Rendering post form
exports.getPostForm = asyncHandler((req, res) => {
  res.render("newPost", {
    title: "Create Post",
    user: req.user,
    error: "",
    success: "",
  });
});
//Creating new post
exports.createPost = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  //validation
  //   if (!req.files || req.files.length === 0) {
  //     return res.render("newPost", {
  //       title: "Create Post",
  //       user: req.user,
  //       error: "Please upload at least one image",
  //       success: "",
  //     });
  //   }
  const images = await Promise.all(
    req.files.map(async (file) => {
      //console.log("file", file);
      //Save the images into our database
      const newFile = new FileModel({
        url: file.path,
        public_id: file.filename,
        uploaded_by: req.user._id,
      });
      await newFile.save();
      return {
        url: newFile.url,
        public_id: newFile.public_id,
      };
    }),
  );
  //Create post
  const newPost = new Post({
    title,
    content,
    author: req.user._id,
    images,
  });
  await newPost.save();
  //console.log("newPost", newPost);
  res.render("newPost", {
    title: "Create Post",
    user: req.user,
    success: "Post created successfully",
    error: "",
  });
});

//Get all posts
exports.getAllPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find().populate("author", "username");
  res.render("posts", {
    title: "All Posts",
    posts,
    user: req.user,
    success: "",
    error: "",
  });
});

//get post by id
exports.getPostById = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id)
    .populate("author", "username")
    .populate({
      path: "comments",
      populate: {
        path: "author",
        model: "User",
        select: "username",
      },
    });
  res.render("postDetails", {
    title: "Post",
    post,
    user: req.user,
    success: "",
    error: "",
  });
});
//get edit post form
exports.getEditPostForm = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.render("postDetails", {
      title: "Post",
      post,
      user: req.user,
      success: "",
      error: "Post not found",
      success: "",
    });
  }
  res.render("editPOst", {
    title: "Edit Post",
    post,
    user: req.user,
    error: "",
    success: "",
  });
});

//update post
exports.updatePost = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  console.log(req.body);
  //find the post
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.render("postDetails", {
      title: "Post",
      post,
      user: req.user,
      success: "",
      error: "Post not found",
    });
  }
  //check if the user is the author of the post
  if (post.author.toString() !== req.user._id.toString()) {
    return res.render("postDetails", {
      title: "Post",
      post,
      user: req.user,
      success: "",
      error: "You are not authorized to edit this post",
    });
  }
  post.title = title || post.title;
  post.content = content || post.content;
  //console.log(req.files);
  if (req.files?.length > 0) {
    await Promise.all(
      post.images.map(async (image) => {
        await cloudinary.uploader.destroy(image.public_id);
      }),
    );
  }
  post.images = await Promise.all(
    req.files.map(async (file) => {
      const newFile = new FileModel({
        url: file.path,
        public_id: file.filename,
        uploaded_by: req.user._id,
      });
      await newFile.save();
      return {
        url: newFile.url,
        public_id: newFile.public_id,
      };
    }),
  );
  await post.save();
  res.redirect(`/posts/${post._id}`);
});
