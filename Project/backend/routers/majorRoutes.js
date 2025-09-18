const express = require("express");
const router = express.Router();
const majorController = require("../controllers/majorController");

// CRUD cho ngành
router.post("/", majorController.createMajor);       // Tạo ngành
router.get("/", majorController.getAllMajors);      // Lấy tất cả ngành
router.get("/:id", majorController.getMajorById);   // Lấy ngành theo ID
router.put("/:id", majorController.updateMajor);    // Cập nhật ngành
router.delete("/:id", majorController.deleteMajor); // Xoá ngành

module.exports = router;
