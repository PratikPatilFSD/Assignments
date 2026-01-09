const pool = require('../config/db');

const createParent = (instituteId, name, phone) =>
  pool.query(
    'INSERT INTO parent (institute_id, parent_name, phone) VALUES ($1,$2,$3)',
    [instituteId, name, phone]
  );

const getParents = () =>
  pool.query('SELECT * FROM parent');

const updateParent = (id, name, phone) =>
  pool.query(
    'UPDATE parent SET parent_name=$1, phone=$2 WHERE parent_id=$3',
    [name, phone, id]
  );

const deleteParent = (id) =>
  pool.query(
    'DELETE FROM parent WHERE parent_id=$1',
    [id]
  );

module.exports = {
  createParent,
  getParents,
  updateParent,
  deleteParent
};
