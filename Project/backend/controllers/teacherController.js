const Teacher = require("../models/Teacher.model");
const Faculty = require("../models/Faculty.model");
const Major = require("../models/Major.model");
const Course = require("../models/Course.model");
const User = require("../models/User.model");
// Lấy tất cả giáo viên
exports.getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find()
      .populate("facultyId", "name")
      .populate("majorIds", "name")
      .populate({
        path: "userId",
        select: "username email phone role" // không cần password vì hash vô nghĩa
      });
    res.json(teachers);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

// Lấy giáo viên theo ID
exports.getTeacherById = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id)
      .populate("facultyId", "name")
      .populate("majorIds", "name")
      .populate("userId", "username email phone role"); // hiển thị thông tin tài khoản

    if (!teacher) return res.status(404).json({ error: "Không tìm thấy giáo viên" });

    res.json(teacher);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

// Tạo mới giáo viên
exports.createTeacher = async (req, res) => {
  try {
    const { facultyId, majorIds, subjectIds, username, email, password, phone, fullName } = req.body;

    // --- Validate faculty ---
    if (facultyId) {
      const faculty = await Faculty.findById(facultyId);
      if (!faculty) return res.status(400).json({ error: "Khoa không tồn tại" });
    }

    // --- Validate majors ---
    if (majorIds?.length > 0) {
      const majors = await Major.find({ _id: { $in: majorIds } });
      if (majors.length !== majorIds.length) {
        return res.status(400).json({ error: "Một số ngành không tồn tại" });
      }
    }

    // --- Validate subjects ---
    if (subjectIds?.length > 0) {
      const courses = await Course.find({ _id: { $in: subjectIds } });
      if (courses.length !== subjectIds.length) {
        return res.status(400).json({ error: "Một số môn học không tồn tại" });
      }
    }

    // --- Tạo User ---
    const user = new User({
      username,
      email,
      password, // nhớ hash bằng middleware trong UserSchema
      role: "teacher",
      phone,
    });
    await user.save();

    // --- Tạo Teacher ---
    const teacher = new Teacher({
      ...req.body,
      userId: user._id,
    });
    await teacher.save();

    const populatedTeacher = await Teacher.findById(teacher._id)
      .populate("facultyId", "name")
      .populate("majorIds", "name")
      .populate("userId", "username email phone role");

    res.status(201).json(populatedTeacher);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};

// Cập nhật giáo viên
// PUT /teachers/:id
exports.updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      teacherCode,
      fullName,
      dob,
      gender,
      address,
      phone,
      email,
      degree,
      facultyId,
      majorIds,
      username,
      password, // lấy từ body
    } = req.body;

    // Tìm teacher
    const teacher = await Teacher.findById(id).populate("userId");
    if (!teacher) {
      return res.status(404).json({ error: "Teacher not found" });
    }

    // Cập nhật thông tin teacher
    teacher.teacherCode = teacherCode || teacher.teacherCode;
    teacher.fullName = fullName || teacher.fullName;
    teacher.dob = dob || teacher.dob;
    teacher.gender = gender || teacher.gender;
    teacher.address = address || teacher.address;
    teacher.phone = phone || teacher.phone;
    teacher.email = email || teacher.email;
    teacher.degree = degree || teacher.degree;
    teacher.facultyId = facultyId || teacher.facultyId;
    teacher.majorIds = majorIds || teacher.majorIds;
    await teacher.save();

    // Cập nhật thông tin User liên kết
    // Cập nhật thông tin User liên kết
    const user = await User.findById(teacher.userId._id);
    if (user) {
      user.username = username || user.username;
      user.email = email || user.email;
      user.phone = phone || user.phone;

      if (password && password.trim() !== "") {
        user.password = password; // KHÔNG hash ở đây
      }

      await user.save(); // middleware sẽ tự hash nếu password thay đổi
    }


    res.json({ message: "Teacher updated successfully", teacher, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};


// Xoá giáo viên
exports.deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!teacher) return res.status(404).json({ error: "Không tìm thấy giáo viên" });

    // Xoá luôn user đi kèm
    await User.findByIdAndDelete(teacher.userId);

    res.json({ message: "Xoá giáo viên thành công" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getTeachersByCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId).populate("majorId");
    if (!course) return res.status(404).json({ message: "Môn học không tồn tại" });

    const facultyId = course.majorId.facultyId;
    const majorId = course.majorId._id;

    // Giảng viên cùng khoa hoặc có chuyên ngành phù hợp
    const teachers = await Teacher.find({
      $or: [
        { facultyId: facultyId },
        { majorIds: majorId }
      ]
    }).select("fullName teacherCode email");

    res.json(teachers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi server" });
  }
};