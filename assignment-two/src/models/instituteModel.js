const pool = require('../config/db');

const createInstitute = (franchiseId, name) =>
  pool.query(
    'INSERT INTO institute (franchise_id, institute_name) VALUES ($1,$2)',
    [franchiseId, name]
  );

const getInstitutes = () =>
  pool.query('SELECT * FROM institute');

const updateInstitute = (id, name) =>
  pool.query(
    'UPDATE institute SET institute_name=$1 WHERE institute_id=$2',
    [name, id]
  );

const deleteInstitute = (id) =>
  pool.query(
    'DELETE FROM institute WHERE institute_id=$1',
    [id]
  );

module.exports = {
  createInstitute,
  getInstitutes,
  updateInstitute,
  deleteInstitute
};
