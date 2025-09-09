const mongoose = require("mongoose");
const Schema = mongoose.Schema;

/**
 * Enrollment (Đăng ký môn học)
    Liên kết sinh viên ↔ lớp học phần.
    Lưu việc sinh viên đăng ký, hủy, trạng thái đăng ký.
 */

const enrollmentSchema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: "Student", required: true },
  classId: { type: Schema.Types.ObjectId, ref: "ClassSection", required: true },
  enrolledAt: { type: Date, default: Date.now },
  status: { type: String, enum: ["enrolled", "dropped", "waitlisted"], default: "enrolled" },
  gradeReleased: { type: Boolean, default: false }
});

module.exports = mongoose.model("Enrollment", enrollmentSchema);
