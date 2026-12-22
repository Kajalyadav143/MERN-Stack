const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();

const PORT = 3000;

//========================
//1. Built-in Middleware
//========================
app.use(express.json()); //Parse json
app.use(express.static("public"));

//========================
//2. Third-Party Middleware
//========================
app.use(morgan("dev")); //Log HTTP request
app.use(cors()); //Allow Cross-origin Request
app.get("/about", (req, res) => {
  res.json({ message: "Welcome to about page" });
});

//========================
//3. Custom Middleware
//========================
app.use((req, res, next) => {
  console.log(`Custom Logger: ${req.method}-${req.url}`);
  req.requestTime = new Date();
  next();
}); //Log HTTP request
app.use(cors()); //Allow Cross-origin Request
app.get("/about", (req, res) => {
  console.log(req.requestTime);
  res.json({ message: "Welcome to about page" });
});

//========================
//3.Application-Level Middleware
//========================
app.get(
  "/admin",
  (req, res, next) => {
    console.log("Checking admin access...");
    //You could authentication
    next();
  },
  (req, res) => {
    res.json({ message: "Welcome to Admin Panel!" });
  },
);

//========================
//3.Router-Level Middleware
//========================
const userRouter = express.Router();
userRouter.use((req, res, next) => {
  console.log("User router middleware called");
  next();
});
userRouter.get("/profile", (req, res) => {
  res.json({ message: "User Profile" });
});
app.get("/about", (req, res) => {
  console.log(req.requestTime);
  res.json({ message: "Welcome to about page" });
});

app.use("/", userRouter);
app.listen(PORT, console.log("Server is up and running"));
