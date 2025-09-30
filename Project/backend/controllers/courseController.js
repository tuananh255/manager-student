const Course = require("../models/Course.model");
const Major = require("../models/Major.model");
const Teacher = require("../models/Teacher.model");

// 📍 Lấy tất cả môn học
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate({
        path: "majorId",
        select: "name facultyId",
        populate: { path: "facultyId", select: "name" }
      })
      .populate("teacherIds", "fullName teacherCode email")
      .populate("prerequisites", "name code");

    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// 📍 Lấy môn học theo ID
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate({
        path: "majorId",
        select: "name facultyId",
        populate: { path: "facultyId", select: "name" }
      })
      .populate("teacherIds", "fullName teacherCode email")
      .populate("prerequisites", "name code");

    if (!course) return res.status(404).json({ error: "Không tìm thấy môn học" });
    res.json(course);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// 📍 Tạo mới môn học
exports.createCourse = async (req, res) => {
  try {
    const { majorId, teacherIds } = req.body;

    // Kiểm tra ngành
    const major = await Major.findById(majorId);
    if (!major) return res.status(400).json({ error: "Ngành không tồn tại" });

    // Kiểm tra giảng viên (nếu có)
    if (teacherIds && teacherIds.length > 0) {
      const foundTeachers = await Teacher.find({ _id: { $in: teacherIds } });
      if (foundTeachers.length !== teacherIds.length) {
        return res.status(400).json({ error: "Có giảng viên không tồn tại" });
      }
    }

    const course = new Course(req.body);
    await course.save();

    // Populate dữ liệu cho frontend
    await course.populate([
      {
        path: "majorId",
        select: "name facultyId",
        populate: { path: "facultyId", select: "name" }
      },
      { path: "teacherIds", select: "fullName teacherCode email" },
      { path: "prerequisites", select: "name code" }
    ]);

    res.status(201).json(course);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};

// 📍 Cập nhật môn học
exports.updateCourse = async (req, res) => {
  try {
    const { majorId, teacherIds } = req.body;

    // Kiểm tra ngành (nếu thay đổi)
    if (majorId) {
      const major = await Major.findById(majorId);
      if (!major) return res.status(400).json({ error: "Ngành không tồn tại" });
    }

    // Kiểm tra giảng viên (nếu có)
    if (teacherIds && teacherIds.length > 0) {
      const foundTeachers = await Teacher.find({ _id: { $in: teacherIds } });
      if (foundTeachers.length !== teacherIds.length) {
        return res.status(400).json({ error: "Có giảng viên không tồn tại" });
      }
    }

    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!course) return res.status(404).json({ error: "Không tìm thấy môn học" });

    // Populate dữ liệu sau update
    await course.populate([
      {
        path: "majorId",
        select: "name facultyId",
        populate: { path: "facultyId", select: "name" }
      },
      { path: "teacherIds", select: "fullName teacherCode email" },
      { path: "prerequisites", select: "name code" }
    ]);

    res.json(course);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};

// 📍 Xoá môn học
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ error: "Không tìm thấy môn học" });
    res.json({ message: "Xoá môn học thành công" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
exports.getCoursesByTeacher = async (req, res) => {
  try {
    const { teacherId } = req.params;
    if (!teacherId) return res.status(400).json({ error: "teacherId required" });

    const courses = await Course.find({ teacherIds: teacherId })
      .populate({
        path: "majorId",
        select: "name facultyId",
        populate: { path: "facultyId", select: "name" }
      })
      .populate("teacherIds", "fullName teacherCode email");

    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};