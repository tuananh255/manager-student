const mongoose = require("mongoose");
const Schema = mongoose.Schema;

/**
 * Curriculum (Chương trình đào tạo)
 * Liên kết ngành học (Major) với các môn (Course).
 * Xác định môn bắt buộc, tự chọn, số tín chỉ tối thiểu.
 */

const curriculumSchema = new Schema({
  majorId: { type: Schema.Types.ObjectId, ref: "Major", required: true },
  courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  isCompulsory: { type: Boolean, default: true }, // true = bắt buộc, false = tự chọn
  semesterSuggested: { type: Number }, // Gợi ý nên học kỳ mấy
  credit: { type: Number }, // số tín chỉ (nếu muốn override Course.credit)
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

curriculumSchema.index({ majorId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model("Curriculum", curriculumSchema);
