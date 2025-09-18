const Teacher = require("../models/Teacher.model");
const Faculty = require("../models/Faculty.model");
const Major = require("../models/Major.model");
const Course = require("../models/Course.model");

// Lấy tất cả giáo viên
exports.getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find()
      .populate("facultyId", "name")
      .populate("majorIds", "name")
      // .populate("subjectIds", "name code");
    res.json(teachers);
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: err.message });
  }
};

// Lấy giáo viên theo ID
exports.getTeacherById = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id)
      .populate("facultyId", "name")
      .populate("majorIds", "name")
      // .populate("subjectIds", "name code");

    if (!teacher) return res.status(404).json({ error: "Không tìm thấy giáo viên" });
    res.json(teacher);
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: err.message });
  }
};

// Tạo mới giáo viên
exports.createTeacher = async (req, res) => {
  try {
    const { facultyId, majorIds, subjectIds } = req.body;

    if (facultyId) {
      const faculty = await Faculty.findById(facultyId);
      if (!faculty) return res.status(400).json({ error: "Khoa không tồn tại" });
    }

    if (majorIds?.length > 0) {
      const majors = await Major.find({ _id: { $in: majorIds } });
      if (majors.length !== majorIds.length) return res.status(400).json({ error: "Một số ngành không tồn tại" });
    }

    if (subjectIds?.length > 0) {
      const courses = await Course.find({ _id: { $in: subjectIds } });
      if (courses.length !== subjectIds.length) return res.status(400).json({ error: "Một số môn học không tồn tại" });
    }

    const teacher = new Teacher(req.body);
    await teacher.save();
    res.status(201).json(teacher);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Cập nhật giáo viên
exports.updateTeacher = async (req, res) => {
  try {
    const { facultyId, majorIds, subjectIds } = req.body;

    if (facultyId) {
      const faculty = await Faculty.findById(facultyId);
      if (!faculty) return res.status(400).json({ error: "Khoa không tồn tại" });
    }

    if (majorIds?.length > 0) {
      const majors = await Major.find({ _id: { $in: majorIds } });
      if (majors.length !== majorIds.length) return res.status(400).json({ error: "Một số ngành không tồn tại" });
    }

    if (subjectIds?.length > 0) {
      const courses = await Course.find({ _id: { $in: subjectIds } });
      if (courses.length !== subjectIds.length) return res.status(400).json({ error: "Một số môn học không tồn tại" });
    }

    const teacher = await Teacher.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!teacher) return res.status(404).json({ error: "Không tìm thấy giáo viên" });
    res.json(teacher);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Xoá giáo viên
exports.deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!teacher) return res.status(404).json({ error: "Không tìm thấy giáo viên" });
    res.json({ message: "Xoá giáo viên thành công" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
