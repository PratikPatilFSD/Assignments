const router = require('express').Router();
const c = require('../controllers/instituteController');

router.post('/institute', c.createInstitute);
router.get('/institute', c.getInstitutes);
router.put('/institute/:id', c.updateInstitute);
router.delete('/institute/:id', c.deleteInstitute);

module.exports = router;
