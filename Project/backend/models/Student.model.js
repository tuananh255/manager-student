const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const studentSchema = new Schema({
userId: { type: Schema.Types.ObjectId, ref: "User", unique: true, sparse: true },
  studentCode: { type: String, required: true, unique: true }, // MSSV
  fullName: { type: String, required: true },
  dob: { type: Date },
  gender: { type: String, enum: ["male", "female", "other"] },
  address: { type: String },

  // 🔗 Quan hệ
  facultyId: { type: Schema.Types.ObjectId, ref: "Faculty", required: true }, // khoa quản lý
  majorId: { type: Schema.Types.ObjectId, ref: "Major", required: true },     // ngành học
  className: { type: String },   // ví dụ: CNTT-K17
  courseYear: { type: Number },  // khóa học, nên để number (ví dụ: 2021, 2022)

  // Thông tin liên hệ
  phone: { type: String },
  email: { type: String },
  avatarUrl: { type: String },

  // 📚 Môn học đã đăng ký
  enrolledCourses: [{ type: Schema.Types.ObjectId, ref: "Course" }], // thêm để quản lý đăng ký học phần

}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema,"students");
