const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 5000;
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const dbConnect = require("./config/dbConnect");
const userRoutes = require("./routers/userRoutes");
const facultyRoutes = require("./routers/facultyRoutes");
const majorRoutes = require("./routers/majorRoutes");
const courseRoutes = require("./routers/courseRoutes");
const teacherRoutes = require("./routers/teacherRoutes");
const studentRoutes = require("./routers/studentRoutes");
const enrollmentRoutes = require("./routers/enrollmentRoutes");
const classSectionRoutes = require("./routers/classSectionRoutes");
const semesterRoutes = require("./routers/semesterRoutes");
const scheduleRoutes = require("./routers/scheduleRoutes");
const gradeRoutes = require("./routers/grade");

dbConnect()
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: false,
  })
);
app.use(cookieParser());


app.use("/api/auth", userRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/faculties", facultyRoutes);
app.use("/api/majors", majorRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/classsections", classSectionRoutes);
app.use("/api/semesters", semesterRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/grades", gradeRoutes);


app.listen(PORT, () => {
  console.log(
    `Server is running at PORT ${PORT}`
  );
});
