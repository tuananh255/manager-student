const mongoose = require("mongoose");
const Schema = mongoose.Schema;

/**
 * Quản lý môn học: mã môn, tên, số tín chỉ, mô tả, chương trình học.
    Có thể gán môn học cho giảng viên, sinh viên đăng ký.
 */

const courseSchema = new Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  credit: { type: Number, default: 3 },
  program: { type: String },
  facultyId: { type: Schema.Types.ObjectId, ref: "Faculty" },
  description: { type: String },
  prerequisites: [{ type: Schema.Types.ObjectId, ref: "Course" }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Course", courseSchema);
