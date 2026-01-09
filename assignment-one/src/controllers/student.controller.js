const service = require('../services/student.service');

exports.addStudent = async (req, res) => {
    const result = await service.createStudent(req.body);
    res.status(201).json(result.rows[0]);
};

exports.getStudents = async (req, res) => {
    const result = await service.getStudents();
    res.json(result.rows);
};

exports.getStudentById = async (req, res) => {
    const id = req.params.id;
    const result = await service.getStudentById(id);
    res.json(result.rows[0]);
};

exports.updateStudent = async (req, res) => {
    const id = req.params.id;
    const result = await service.updateStudent(id, req.body);
    res.json(result.rows[0]);
};

exports.deleteStudent = async (req, res) => {
    const id = req.params.id;
    await service.deleteStudent(id);
    res.send({ message: 'Student deleted successfully' });
};



