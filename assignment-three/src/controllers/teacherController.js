const attendanceService = require("../services/attendanceService");

exports.markAttendance = async (req, res) => {
  const { teacher_id, attendance_date, status } = req.body;

  if (!teacher_id || !attendance_date || !status) {
    return res.status(400).json({
      error: "teacher_id, attendance_date and status are required"
    });
  }

  if (!["Present", "Absent"].includes(status)) {
    return res.status(400).json({
      error: "status must be Present or Absent"
    });
  }

  try {
    await attendanceService.markTeacherAttendance(req.body);
    res.status(201).json({ message: "Teacher attendance marked" });
  } catch (err) {
    res.status(500).json({
      error: "Failed to mark teacher attendance"
    });
  }
};

exports.updateAttendance = async (req, res) => {
  const { teacher_id, attendance_date, status } = req.body;

  if (!teacher_id || !attendance_date || !status) {
    return res.status(400).json({
      error: "All fields are required"
    });
  }

  try {
    await attendanceService.updateTeacherAttendance(req.body);
    res.json({ message: "Teacher attendance updated" });
  } catch (err) {
    res.status(500).json({
      error: "Failed to update teacher attendance"
    });
  }
};

exports.deleteAttendance = async (req, res) => {
  const { teacher_id, attendance_date } = req.body;

  if (!teacher_id || !attendance_date) {
    return res.status(400).json({
      error: "teacher_id and attendance_date are required"
    });
  }

  try {
    await attendanceService.deleteTeacherAttendance(req.body);
    res.json({ message: "Teacher attendance deleted" });
  } catch (err) {
    res.status(500).json({
      error: "Failed to delete teacher attendance"
    });
  }
};
