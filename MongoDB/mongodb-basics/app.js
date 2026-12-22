const express = require("express");
const mongoose = require("mongoose");
//!Express Instance
const app = express();

const PORT = 5000;

//!Connect to DB
const URI =
  "mongodb+srv://kajalyadav0610_db_user:wFlCmYCAqbiswvYe@cluster0.old8mpq.mongodb.net/";
mongoose
  .connect(URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log(`Error Connecting to MOngoDb ${error.message}`);
  });

//Define Task Schema and  model
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, //Date created,updated
  },
);

//Model
const Task = mongoose.model("Task", taskSchema);

//!Common Schema types with validations
const userschema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      minLength: [2, "Name must be atleast 2 charactrs long"],
      MaxLength: [50, "Name cannot excee 50 characters"],
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [0, "Age cannot be negative"],
      max: [120, "Age seems too high"],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    hobbies: {
      type: [String],
      validate: {
        validator: (arr) => arr.length <= 5,
        message: "A user can have up to 5 hobbies only",
      },
    },
    location: {
      city: {
        type: String,
        required: [true, "City is required"],
      },
      country: {
        type: String,
        required: [true, "Country is required"],
      },
    },
    scores: [Number],
    metaData: {
      type: mongoose.Schema.Types.Mixed,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    role: {
      type: String,
      enum: {
        values: ["user", "admin"],
        message: "Role must be either user or admin",
      },
      default: "user",
    },
  },
  {
    timestamps: true,
  },
);
//Compile to form model
const User = mongoose.model("User", userschema);

//!Create new user
User.create({
  name: "Kajal Yadav",
  age: 30,
  isActive: false,
  hobbies: ["Reading", "Coding", "Hiking"],
  location: { city: "London", country: "USA" },
  scores: [80, 92, 95.6],
  metadata: {
    browser: "Chrome",
    loginCount: 15,
    notes: "Frequent contributor",
  },
  email: "kajal@gmail.com",
  role: "admin",
})
  .then((user) => {
    console.log(user);
  })
  .catch((err) => {
    console.log(err);
  });
//!Create new task
// Task.create({ title: "Shopping", completed: true })
//   .then((savedDoc) => {
//     console.log(savedDoc);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//!Fetch all task
// Task.find({ completed: true })
//   .then((tasks) => {
//     console.log(tasks);
//   })
//   .catch((e) => {
//     console.log(e);
//   });

//!Find a task by ID
// Task.findById("6afabeb4a35b37ecfcc0b32e")
//   .then((task) => {
//     console.log(task);
//   })
//   .catch((e) => {
//     console.log(e);
//   });

//!Find a task by ID
// Task.findByIdAndUpdate(
//   "6afabeb4a35b37ecfcc0b32e",
//   { title: "Watch Movies", completed: false },
//   { new: true },
// )
//   .then((Updatedtask) => {
//     console.log(Updatedtask);
//   })
//   .catch((e) => {
//     console.log(e);
//   });
//!Find by ID and Delete
// Task.findByIdAndDelete("6afabeb4a35b37ecfcc0b32e")
//   .then(() => {
//     console.log("task Deleted");
//   })
//   .catch((e) => {
//     console.log(e);
//   });
//!Start the Server
app.listen(PORT, console.log(`Server is running...`));
