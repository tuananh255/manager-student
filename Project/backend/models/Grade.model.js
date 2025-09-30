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
    attendance: { type: Number, min: 0, max: 10 },   // chuyên cần
    oral: { type: Number, min: 0, max: 10 },         // kiểm tra miệng
    midterm: { type: Number, min: 0, max: 10 },      // giữa kỳ
    final: { type: Number, min: 0, max: 10 },        // cuối kỳ
    other: { type: Number, min: 0, max: 10 },        // điểm khác
    total: { type: Number, min: 0, max: 10 } 
  },
  letter: { type: String, enum: ["A", "B", "C", "D", "F", "P", "NP"] },
  gpa: { type: Number, min: 0, max: 4 },
  status: { type: String, enum: ["passed", "failed", "incomplete"] },
  updatedAt: { type: Date, default: Date.now }
});

// auto compute letter/gpa
gradeSchema.pre("save", function(next) {
  const s = this.scores;

  // Nếu chưa có tổng, tự tính tổng
  if (s) {
    const total = 
      (s.attendance || 0) * 0.1 + 
      (s.oral || 0) * 0.1 + 
      (s.midterm || 0) * 0.3 + 
      (s.final || 0) * 0.4 + 
      (s.other || 0) * 0.1; // weight có thể điều chỉnh theo yêu cầu
    this.scores.total = Math.round(total * 100) / 100; // làm tròn 2 chữ số

    const t = this.scores.total;
    if (t >= 8.5) { this.letter = "A"; this.gpa = 4.0; this.status = "passed"; }
    else if (t >= 7.0) { this.letter = "B"; this.gpa = 3.0; this.status = "passed"; }
    else if (t >= 5.5) { this.letter = "C"; this.gpa = 2.0; this.status = "passed"; }
    else if (t >= 4.0) { this.letter = "D"; this.gpa = 1.0; this.status = "passed"; }
    else { this.letter = "F"; this.gpa = 0.0; this.status = "failed"; }
  }

  next();
});


module.exports = mongoose.model("Grade", gradeSchema);
