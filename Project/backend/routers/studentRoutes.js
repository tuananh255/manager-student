const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

// CRUD sinh viên
router.post("/", studentController.createStudent);
router.get("/", studentController.getStudents);
router.get("/by-user/:userId", studentController.getStudentByUserId);
router.get("/:id", studentController.getStudentById);
router.put("/:id", studentController.updateStudent);
router.delete("/:id", studentController.deleteStudent);

module.exports = router;
