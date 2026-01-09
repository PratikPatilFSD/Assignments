const router = require('express').Router();
const c = require('../controllers/parentController');

router.post('/parent', c.createParent);
router.get('/parent', c.getParents);
router.put('/parent/:id', c.updateParent);
router.delete('/parent/:id', c.deleteParent);

module.exports = router;
