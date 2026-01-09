const r=require('express').Router(),c=require('../controllers/franchiseController');
r.post('/franchise',c.create);
r.get('/franchise',c.get);
r.put('/franchise/:id',c.update);
r.delete('/franchise/:id',c.delete);
module.exports=r;
