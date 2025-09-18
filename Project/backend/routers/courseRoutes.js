const express = require("express");
const router = express.Router();
const {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");

// 📌 CRUD cho Course
router.get("/", getAllCourses);        // Lấy tất cả môn học
router.get("/:id", getCourseById);     // Lấy môn học theo ID
router.post("/", createCourse);        // Tạo mới môn học
router.put("/:id", updateCourse);      // Cập nhật môn học
router.delete("/:id", deleteCourse);   // Xoá môn học

module.exports = router;
