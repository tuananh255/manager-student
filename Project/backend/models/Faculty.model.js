const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const facultySchema = new Schema({
  name: { type: String, required: true },
  code: { type: String },
  description: { type: String },
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });

// Virtual teachers
facultySchema.virtual("teachers", {
  ref: "Teacher",
  localField: "_id",
  foreignField: "facultyId",
});

// Virtual majors
facultySchema.virtual("majors", {
  ref: "Major",
  localField: "_id",
  foreignField: "facultyId",
});

module.exports = mongoose.model("Faculty", facultySchema);
