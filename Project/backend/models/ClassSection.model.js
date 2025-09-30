const mongoose = require("mongoose");
const Schema = mongoose.Schema;

/**
 * (Lớp học phần)
    Một lớp cụ thể được mở cho một môn học trong học kỳ.
    Có mã lớp học phần, giảng viên phụ trách, thời khóa biểu, giới hạn số SV.
 */

const classSectionSchema = new Schema({
  courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  teacherId: { type: Schema.Types.ObjectId, ref: "Teacher" },
  classCode: { type: String, required: true },
  semesterId: { type: Schema.Types.ObjectId, ref: "Semester", required: true },
  year: { type: String },
  schedule: [{
    date: { type: Date, required: true }, // ngày thực tế
    type: { type: String, enum: ['study', 'exam'], required: true },
    session: { type: String, enum: ['morning','afternoon','evening'], required: true },
    period: { type: String }, // tiết 1-3, 4-6...
    room: { type: String },
    teacherId: { type: Schema.Types.ObjectId, ref: 'Teacher' },
    subjectName: { type: String },
  }],

  location: { type: String },
  maxStudents: { type: Number, default: 60 },
  currentStudents: { type: Number, default: 0 },
  status: { type: String, enum: ["open", "closed", "cancelled"], default: "open" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ClassSection", classSectionSchema);
