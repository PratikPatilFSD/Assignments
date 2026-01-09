const router = require('express').Router();
const c = require('../controllers/classController');

router.post('/class', c.createClass);
router.get('/class', c.getClasses);
router.put('/class/:id', c.updateClass);
router.delete('/class/:id', c.deleteClass);

module.exports = router;
