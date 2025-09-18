const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const teacherSchema = new Schema({
  // Nếu bạn muốn tự động tạo userId sau này thì có thể bỏ required tạm thời
  userId: { type: Schema.Types.ObjectId, ref: "User" },

  teacherCode: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  dob: { type: Date },
  gender: { type: String, enum: ["male", "female", "other"] },
  address: { type: String },
  phone: { type: String },
  email: { type: String },
  degree: { type: String },
  facultyId: { type: Schema.Types.ObjectId, ref: "Faculty" },
  majorIds: [{ type: Schema.Types.ObjectId, ref: "Major" }],
  // subjectIds: [{ type: Schema.Types.ObjectId, ref: "Course" }],
}, { timestamps: true }); // tự động tạo createdAt & updatedAt

module.exports = mongoose.model("Teacher", teacherSchema);
