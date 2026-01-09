const attendanceService = require("../services/attendanceService");

exports.markAttendance = async (req, res) => {
  const { student_id, subject_id, attendance_date, status } = req.body;

  // REQUEST BODY VALIDATION
  if (!student_id || !subject_id || !attendance_date || !status) {
    return res.status(400).json({
      error: "student_id, subject_id, attendance_date and status are required"
    });
  }

  if (!["Present", "Absent"].includes(status)) {
    return res.status(400).json({
      error: "status must be Present or Absent"
    });
  }

  try {
    await attendanceService.markStudentAttendance(req.body);
    res.status(201).json({ message: "Student attendance marked" });
  } catch (err) {
    res.status(500).json({
      error: "Failed to mark student attendance",
      details: err.message
    });
  }
};

exports.updateAttendance = async (req, res) => {
  const { student_id, subject_id, attendance_date, status } = req.body;

  if (!student_id || !subject_id || !attendance_date || !status) {
    return res.status(400).json({
      error: "All fields are required for update"
    });
  }

  if (!["Present", "Absent"].includes(status)) {
    return res.status(400).json({
      error: "status must be Present or Absent"
    });
  }

  try {
    await attendanceService.updateStudentAttendance(req.body);
    res.json({ message: "Student attendance updated" });
  } catch (err) {
    res.status(500).json({
      error: "Failed to update student attendance"
    });
  }
};

exports.deleteAttendance = async (req, res) => {
  const { student_id, subject_id, attendance_date } = req.body;

  if (!student_id || !subject_id || !attendance_date) {
    return res.status(400).json({
      error: "student_id, subject_id and attendance_date are required"
    });
  }

  try {
    await attendanceService.deleteStudentAttendance(req.body);
    res.json({ message: "Student attendance deleted" });
  } catch (err) {
    res.status(500).json({
      error: "Failed to delete student attendance"
    });
  }
};
