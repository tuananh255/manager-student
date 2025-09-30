const express = require("express");
const router = express.Router();
const scheduleController = require("../controllers/scheduleController");

// CRUD lịch học lớp
router.post("/", scheduleController.addScheduleToClass); // thêm mới
router.put("/:classId/:scheduleIndex", scheduleController.updateSchedule);
router.delete("/:classId/:scheduleIndex", scheduleController.deleteSchedule);

// Lấy lịch theo class/student/teacher
router.get("/class/:classId", scheduleController.getSchedulesByClass);
router.get("/student/:studentId", scheduleController.getSchedulesByStudent);
router.get("/teacher/:teacherId", scheduleController.getSchedulesByTeacher);

module.exports = router;
