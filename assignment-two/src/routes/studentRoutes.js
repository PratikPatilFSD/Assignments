const router = require('express').Router();
const c = require('../controllers/studentController');

router.post('/student', c.createStudent);
router.get('/student', c.getStudents);
router.put('/student/:id', c.updateStudent);
router.delete('/student/:id', c.deleteStudent);
router.get('/student/details', c.getStudentDetails);

module.exports = router;






