const mysql = require('mysql2');

// REPLACE WITH YOUR ACTUAL CREDENTIALS
const pool = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',      // default XAMPP/WAMP user
  password: '',      // default XAMPP/WAMP password (empty)
  database: 'studyflow_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 10000 // 10 seconds timeout
});

module.exports = pool.promise();
