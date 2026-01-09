const franchise = require('../routes/franchiseRoutes');
const institute = require('../routes/instituteRoutes');
const classR = require('../routes/classRoutes');
const parent = require('../routes/parentRoutes');
const student = require('../routes/studentRoutes');

module.exports = (app) => {
  app.use(franchise);
  app.use(institute);
  app.use(classR);
  app.use(parent);
  app.use(student);
};
