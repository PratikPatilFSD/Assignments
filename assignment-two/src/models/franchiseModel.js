const pool = require('../config/db');
module.exports = {
  create: (name) => pool.query('INSERT INTO franchise(franchise_name) VALUES($1)',[name]),
  getAll: () => pool.query('SELECT * FROM franchise'),
  update: (id,name) => pool.query('UPDATE franchise SET franchise_name=$1 WHERE franchise_id=$2',[name,id]),
  delete: (id) => pool.query('DELETE FROM franchise WHERE franchise_id=$1',[id])
};
