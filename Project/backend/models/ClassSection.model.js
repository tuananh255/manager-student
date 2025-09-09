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
  semester: { type: String },
  year: { type: String },
  schedule: [{
    dayOfWeek: { type: Number, enum: [1,2,3,4,5,6,7] }, // 1=Monday
    session: { type: String, enum: ['morning','afternoon','evening'] },
    period: { type: String },
    room: { type: String }
  }],
  location: { type: String },
  maxStudents: { type: Number, default: 60 },
  currentStudents: { type: Number, default: 0 },
  status: { type: String, enum: ["open", "closed", "cancelled"], default: "open" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ClassSection", classSectionSchema);
