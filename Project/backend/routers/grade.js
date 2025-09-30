// routes/grades.js
const express = require("express");
const router = express.Router();
const Grade = require("../models/Grade.model");
const StudentModel = require("../models/Student.model");

// Lấy tất cả grade của sinh viên
// Optional: ?classId=...
router.get("/student/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { classId } = req.query;

    // Tìm student theo userId
    const student = await StudentModel.findOne({ userId });
    if (!student) return res.status(404).json({ message: "Student not found" });

    const filter = { studentId: student._id };
    if (classId) filter.classId = classId;

    const grades = await Grade.find(filter)
      .populate("classId", "classCode courseId")
      .populate("courseId", "name code");

    res.json(grades);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
