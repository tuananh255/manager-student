const mongoose = require("mongoose");
const Schema = mongoose.Schema;

/**
 * Semester (Học kỳ)
 * Quản lý các kỳ học trong năm (HK1, HK2, Hè…).
 * Cho phép mở/đóng đăng ký môn học, quản lý mốc thời gian.
 */

const semesterSchema = new Schema({
  name: { type: String, required: true }, // Ví dụ: "HK1 2025-2026"
  code: { type: String, required: true, unique: true }, // Ví dụ: "2025-HK1"
  year: { type: String, required: true }, // Ví dụ: "2025-2026"
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  registrationStart: { type: Date }, // thời gian mở đăng ký môn
  registrationEnd: { type: Date },   // thời gian đóng đăng ký môn
  status: { type: String, enum: ["upcoming", "active", "closed"], default: "upcoming" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Semester", semesterSchema);
