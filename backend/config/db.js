//CONEXÃO COM O BANCO
const { Pool } = require('pg');

// Aqui usamos as credenciais que definimos no docker-compose.yml
const pool = new Pool({
  user: 'devcode_user',
  host: 'localhost',
  database: 'devcode_ecommerce',
  password: 'devcode_password',
  port: 5432,
});

pool.on('connect', () => {
  console.log('Conectado ao banco de dados PostgreSQL!');
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};