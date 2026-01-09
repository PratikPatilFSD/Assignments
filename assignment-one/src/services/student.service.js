const db = require('../config/db');

const createStudent = async (data) => {
    return db.query(
        `INSERT INTO students
        (admission_no, first_name, last_name, gender, date_of_birth,
         class, section, email, phone, address)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
         RETURNING *`,
        Object.values(data)
    );
};

const getStudents = async () => {
    return db.query('SELECT * FROM students');
};
const getStudentById = async (id) => {
    return db.query(
        'SELECT * FROM students WHERE id = $1',
        [id]
    );
};

const updateStudent = async (id, data) => {
    return db.query(
        `UPDATE students
         SET first_name=$1,
             last_name=$2,
             class=$3,
             section=$4,
             phone=$5,
             address=$6
         WHERE id=$7
         RETURNING *`,
        [
            data.first_name,
            data.last_name,
            data.class,
            data.section,
            data.phone,
            data.address,
            id
        ]
    );
};

const deleteStudent = async (id) => {
    return db.query(
        'DELETE FROM students WHERE id = $1',
        [id]
    );
};


module.exports = { createStudent, getStudents };
module.exports = {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};



