const service = require('../services/studentService');

const createStudent = async (req, res) => {
  const { student_name, institute_id, class_id, parent_id } = req.body;

  if (!student_name || !institute_id || !class_id || !parent_id) {
    return res.status(400).json({
      success: false,
      error: 'All student fields are required'
    });
  }

  try {
    await service.addStudent(req.body);
    res.status(201).json({ success: true, message: 'Student created' });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

const getStudents = async (req, res) => {
  try {
    const result = await service.fetchStudents();
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const updateStudent = async (req, res) => {
  const { student_name } = req.body;

  if (!student_name) {
    return res.status(400).json({
      success: false,
      error: 'student_name is required'
    });
  }

  try {
    await service.editStudent(req.params.id, req.body);
    res.json({ success: true, message: 'Student updated' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    await service.removeStudent(req.params.id);
    res.json({ success: true, message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent
};
