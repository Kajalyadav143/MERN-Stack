import express from "express";
import mongoose from "mongoose";

//!Express instance
const app = express();
const PORT = 5000;
const MONGO_URI =
  "mongodb+srv://kajalyadav0610_db_user:wFlCmYCAqbiswvYe@cluster0.old8mpq.mongodb.net/";
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log(`Error Connecting to MOngoDb ${error.message}`);
  });

//Course Schema
const courseSchema = new mongoose.Schema(
  {
    title: String,
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
  },
  { timestamps: true },
);

//Compile
const Course = mongoose.model("Course", courseSchema);

//Course Schema
const studentSchema = new mongoose.Schema(
  {
    name: String,
    courses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
  },
  { timestamps: true },
);
//Compile
const Student = mongoose.model("Student", studentSchema);
//!Create some courses
// Course.create({
//   title: "MangoDB Mastery",
// })
//   .then((course) => {
//     console.log(course);
//   })
//   .catch((e) => {
//     console.log(e);
//   });
//!Create Student and enroll (courses)
// Student.create({
//   name: "Kajal Yadav",
//   courses: ["6afaf46f82f1264e7930c7a1", "6afafc862c951f71b3a3b1c8"],
// })
//   .then((studentWithCourses) => {
//     console.log(studentWithCourses);
//   })
//   .catch((e) => {
//     console.log(e);
//   });
//!Update courses to reference the student
//Course.updateMany(
//   {
//     _id: { $in: ["6afaf46f82f1264e7930c7a1", "6afafc862c951f71b3a3b1c8"] },
//   },
//   {
//     $push: { students: "6afafdce470a8fe3dda82834" },
//   },
// )
//   .then((updatestudent) => {
//     console.log(updatestudent);
//   })
//   .catch((e) => {
//     console.log(e);
//   });
//!Get student and their enrolled courses
// Student.findById("6afafdce470a8fe3dda82834")
//   .populate("courses", "title") //only show title
//   .then((courses) => {
//     console.log(courses);
//   })
//   .catch((e) => {
//     console.log(e);
//   });
//!Get course and its students
Course.findById("6afaf46f82f1264e7930c7a1")
  .populate("students", "title") //only show title
  .then((students) => {
    console.log(students);
  })
  .catch((e) => {
    console.log(e);
  });
//!Start the server
app.listen(PORT, console.log("Server is up and running...."));
