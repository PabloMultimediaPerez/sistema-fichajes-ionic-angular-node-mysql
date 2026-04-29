const mysql = require('mysql');

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'dism',
  password: process.env.DB_PASSWORD || 'usuario',
  database: process.env.DB_NAME || 'api_dism'
});

db.connect((err) => {
  if (err) {
    console.error('Error conectando a la base de datos:', err);
    throw err;
  }
  console.log(`Conectado a la base de datos MySQL (${process.env.DB_NAME || 'api_dism'})`);
});

module.exports = db;
