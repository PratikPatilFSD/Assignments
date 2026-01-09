const attendanceService = require("../services/attendanceService");

exports.markAttendance = async (req, res) => {
  const { staff_id, attendance_date, status } = req.body;

  if (!staff_id || !attendance_date || !status) {
    return res.status(400).json({
      error: "staff_id, attendance_date and status are required"
    });
  }

  if (!["Present", "Absent"].includes(status)) {
    return res.status(400).json({
      error: "status must be Present or Absent"
    });
  }

  try {
    await attendanceService.markStaffAttendance(req.body);
    res.status(201).json({ message: "Staff attendance marked" });
  } catch (err) {
    res.status(500).json({
      error: "Failed to mark staff attendance"
    });
  }
};

exports.updateAttendance = async (req, res) => {
  const { staff_id, attendance_date, status } = req.body;

  if (!staff_id || !attendance_date || !status) {
    return res.status(400).json({
      error: "All fields are required"
    });
  }

  try {
    await attendanceService.updateStaffAttendance(req.body);
    res.json({ message: "Staff attendance updated" });
  } catch (err) {
    res.status(500).json({
      error: "Failed to update staff attendance"
    });
  }
};

exports.deleteAttendance = async (req, res) => {
  const { staff_id, attendance_date } = req.body;

  if (!staff_id || !attendance_date) {
    return res.status(400).json({
      error: "staff_id and attendance_date are required"
    });
  }

  try {
    await attendanceService.deleteStaffAttendance(req.body);
    res.json({ message: "Staff attendance deleted" });
  } catch (err) {
    res.status(500).json({
      error: "Failed to delete staff attendance"
    });
  }
};
