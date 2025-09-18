const express = require("express");
const router = express.Router();
const facultyController = require("../controllers/facultyController");

// CRUD cho khoa
router.post("/", facultyController.createFaculty);       // Tạo khoa
router.get("/", facultyController.getAllFaculties);     // Lấy tất cả khoa
router.get("/:id", facultyController.getFacultyById);   // Lấy khoa theo ID
router.put("/:id", facultyController.updateFaculty);    // Cập nhật khoa
router.delete("/:id", facultyController.deleteFaculty); // Xoá khoa

module.exports = router;
