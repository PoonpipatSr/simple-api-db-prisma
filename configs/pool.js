const mysql = require('mysql2/promise');
const pool = mysql.createPool({
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: 'mysql@sit',
    database: 'sample',
    queueLimit: 0,
    connectionLimit: 8,
    waitForConnections: true,
});
module.exports = pool;