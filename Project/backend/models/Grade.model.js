const mongoose = require("mongoose");
const Schema = mongoose.Schema;

/**
 * Grade (Kết quả học tập)
    Lưu điểm số của sinh viên trong từng lớp học phần.
    Bao gồm: điểm giữa kỳ, cuối kỳ, điểm khác, điểm tổng, xếp loại (A, B, C, D, F), GPA.
    Hỗ trợ nhập điểm, cập nhật điểm, xếp loại học lực.
 */

const gradeSchema = new Schema({
  studentId: { type: Schema.Types.ObjectId, ref: "Student", required: true },
  classId: { type: Schema.Types.ObjectId, ref: "ClassSection", required: true },
  courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  scores: {
    midterm: { type: Number, min: 0, max: 10 },
    final: { type: Number, min: 0, max: 10 },
    other: { type: Number, min: 0, max: 10 },
    total: { type: Number, min: 0, max: 10 }
  },
  letter: { type: String, enum: ["A", "B", "C", "D", "F", "P", "NP"] },
  gpa: { type: Number, min: 0, max: 4 },
  status: { type: String, enum: ["passed", "failed", "incomplete"] },
  updatedAt: { type: Date, default: Date.now }
});

// auto compute letter/gpa
gradeSchema.pre("save", function (next) {
  if (this.scores && this.scores.total != null) {
    const total = this.scores.total;
    if (total >= 8.5) { this.letter = "A"; this.gpa = 4.0; this.status = "passed"; }
    else if (total >= 7.0) { this.letter = "B"; this.gpa = 3.0; this.status = "passed"; }
    else if (total >= 5.5) { this.letter = "C"; this.gpa = 2.0; this.status = "passed"; }
    else if (total >= 4.0) { this.letter = "D"; this.gpa = 1.0; this.status = "passed"; }
    else { this.letter = "F"; this.gpa = 0.0; this.status = "failed"; }
  }
  next();
});

module.exports = mongoose.model("Grade", gradeSchema);
