const model = require('../models/studentModel');

const addStudent = (data) =>
  model.createStudent(
    data.student_name,
    data.institute_id,
    data.class_id,
    data.parent_id
  );

const fetchStudents = () =>
  model.getStudents();

const editStudent = (id, data) =>
  model.updateStudent(id, data.student_name);

const removeStudent = (id) =>
  model.deleteStudent(id);

const fetchStudentDetails = () =>
  model.getStudentDetails();

module.exports = {
  addStudent,
  fetchStudents,
  editStudent,
  removeStudent,
 fetchStudentDetails
};


