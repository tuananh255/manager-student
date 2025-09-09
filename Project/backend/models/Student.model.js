const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const studentSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  studentCode: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  dob: { type: Date },
  gender: { type: String, enum: ["male", "female", "other"] },
  address: { type: String },
  className: { type: String },
  courseYear: { type: String },
  majorId: { type: Schema.Types.ObjectId, ref: "Major" },
  facultyId: { type: Schema.Types.ObjectId, ref: "Faculty" },
  phone: { type: String },
  email: { type: String },
  avatarUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Student", studentSchema);
