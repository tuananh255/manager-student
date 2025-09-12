const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const scheduleSchema = new Schema({
  classId: { type: Schema.Types.ObjectId, ref: 'ClassSection', required: true },
  studentId: { type: Schema.Types.ObjectId, ref: 'Student' }, // optional, nếu muốn cá nhân hoá
  type: { type: String, enum: ['study', 'exam'], required: true },
  date: { type: Date, required: true },
  session: { type: String, enum: ['morning', 'afternoon', 'evening'], required: true },
  period: { type: String }, // ví dụ: "Tiết 1-3"
  room: { type: String },
  teacherId: { type: Schema.Types.ObjectId, ref: 'Teacher' },
  subjectName: { type: String },
  className: { type: String }
}, { timestamps: true });

scheduleSchema.index({ date: 1, session: 1, classId: 1 });
module.exports = mongoose.model("Schedule", scheduleSchema);
