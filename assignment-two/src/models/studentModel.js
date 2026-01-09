const pool = require('../config/db');

const createStudent = (name, instituteId, classId, parentId) =>
  pool.query(
    `INSERT INTO student (student_name, institute_id, class_id, parent_id)
     VALUES ($1,$2,$3,$4)`,
    [name, instituteId, classId, parentId]
  );

const getStudents = () =>
  pool.query('SELECT * FROM student');

const updateStudent = (id, name) =>
  pool.query(
    'UPDATE student SET student_name=$1 WHERE student_id=$2',
    [name, id]
  );

const deleteStudent = (id) =>
  pool.query(
    'DELETE FROM student WHERE student_id=$1',
    [id]
  );


// JOIN Query
const getStudentDetails = () =>
  pool.query(`
    SELECT
      s.student_id,
      s.student_name,
      c.class_name,
      p.parent_name,
      p.phone
    FROM student s
    JOIN class c ON s.class_id = c.class_id
    JOIN parent p ON s.parent_id = p.parent_id
  `);

module.exports = {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent,
  getStudentDetails
};



