const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'school_db',
    password: 'Pratik@2610',
    port: 5432,
});

module.exports = pool;
