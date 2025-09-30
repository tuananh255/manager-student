const express = require("express");
const router = express.Router();
const classSectionController = require("../controllers/classSectionController");

// CRUD
router.get("/for-student", classSectionController.getClassSectionsForStudent);
router.get("/for-teacher", classSectionController.getClassSectionsForTeacher);
router.post("/:classId/scores", classSectionController.updateStudentScores);
router.get("/schedule", classSectionController.getTeacherSchedule);
router.get("/schedule/for-student", classSectionController.getStudentWeeklySchedule);
router.post("/", classSectionController.createClassSection);
router.get("/", classSectionController.getAllClassSections);
router.get("/:id", classSectionController.getClassSectionById);
router.put("/:id", classSectionController.updateClassSection);
router.get("/detail/:id", classSectionController.getClassSectionDetail);
router.get("/open/:courseId", classSectionController.getOpenClassSectionsByCourse);
router.delete("/:id", classSectionController.deleteClassSection);
module.exports = router;
