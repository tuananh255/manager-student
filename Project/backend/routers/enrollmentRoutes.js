const express = require("express");
const router = express.Router();
const enrollmentController = require("../controllers/enrollmentController");

// Sinh viên: Lấy danh sách lớp đã đăng ký
router.get("/student/:studentId", enrollmentController.getStudentEnrollments);

// Admin: Lấy tất cả enrollments
router.get("/", enrollmentController.getAllEnrollments);

// Chi tiết lớp học phần (bao gồm danh sách sinh viên)
router.get("/class/:id", enrollmentController.getClassSectionDetail);

// Đăng ký lớp
router.post("/enroll", enrollmentController.enrollClass);

// Hủy đăng ký lớp
router.post("/drop", enrollmentController.dropClass);

module.exports = router;
