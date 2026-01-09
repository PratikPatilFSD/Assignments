const attendanceService = require("../services/attendanceService");

exports.markAttendance = async (req, res) => {
  try {
    await attendanceService.markTeacherAttendance(req.body);
    res.send("Teacher attendance marked");
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.getAttendance = async (req, res) => {
  try {
    const result = await attendanceService.getTeacherAttendance(
      req.params.teacherId
    );
    res.json(result.rows);
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.updateAttendance = async (req, res) => {
  try {
    await attendanceService.updateTeacherAttendance(req.body);
    res.send("Teacher attendance updated");
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.deleteAttendance = async (req, res) => {
  try {
    await attendanceService.deleteTeacherAttendance(req.body);
    res.send("Teacher attendance deleted");
  } catch (err) {
    res.status(400).send(err.message);
  }
};


