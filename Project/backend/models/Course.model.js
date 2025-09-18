const mongoose = require("mongoose");
const Schema = mongoose.Schema;

/**
 * Quản lý môn học: mã môn, tên, số tín chỉ, mô tả, chương trình học.
 * Gắn trực tiếp với ngành (Major), ngành thuộc khoa (Faculty).
 * Có thể gán môn học cho giảng viên, sinh viên đăng ký.
 */

const courseSchema = new Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  credit: { type: Number, default: 3 },
  program: { type: String }, // chương trình đào tạo
  majorId: { type: Schema.Types.ObjectId, ref: "Major", required: true }, // gắn với ngành
  teacherIds: [{ type: Schema.Types.ObjectId, ref: "Teacher" }],
  description: { type: String },
  prerequisites: [{ type: Schema.Types.ObjectId, ref: "Course" }], // môn tiên quyết
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Course", courseSchema);
