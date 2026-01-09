const model = require('../models/classModel');

const addClass = (data) =>
  model.createClass(data.institute_id, data.class_name);

const fetchClasses = () =>
  model.getClasses();

const editClass = (id, data) =>
  model.updateClass(id, data.class_name);

const removeClass = (id) =>
  model.deleteClass(id);

module.exports = {
  addClass,
  fetchClasses,
  editClass,
  removeClass
};
