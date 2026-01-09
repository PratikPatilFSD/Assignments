const pool = require('../config/db');

const createClass = (instituteId, name) =>
  pool.query(
    'INSERT INTO class (institute_id, class_name) VALUES ($1,$2)',
    [instituteId, name]
  );

const getClasses = () =>
  pool.query('SELECT * FROM class');

const updateClass = (id, name) =>
  pool.query(
    'UPDATE class SET class_name=$1 WHERE class_id=$2',
    [name, id]
  );

const deleteClass = (id) =>
  pool.query(
    'DELETE FROM class WHERE class_id=$1',
    [id]
  );

module.exports = {
  createClass,
  getClasses,
  updateClass,
  deleteClass
};
