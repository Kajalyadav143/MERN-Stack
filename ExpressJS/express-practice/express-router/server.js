const express = require("express");
const userRouter = require("./routes/userRoutes");
const postRouter = require("./routes/postRoute");

const app = express();
const PORT = 3000;
//Routes here
app.use("/users", userRouter);
app.use("/posts", postRouter);

app.listen(PORT, console.log("server running on "));
