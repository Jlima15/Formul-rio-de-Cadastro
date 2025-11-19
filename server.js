const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
const PORT = 3000;


const db = mysql.createConnection({
  host: 'localhost',      
  user: 'root',           
  password: 'Jv230406#',          
  database: 'formulario_db'
});


db.connect((err) => {
  if (err) {
    console.error('Erro ao conectar ao banco:', err);
    return;
  }
  console.log('✅ Conectado ao banco de dados MySQL!');
});


app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); 


app.post('/cadastro', (req, res) => {
  const { nome, idade, email, senha, endereco } = req.body;

  const sql = 'INSERT INTO usuarios (nome, idade, email, senha, endereco) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [nome, idade, email, senha, endereco], (err, result) => {
    if (err) {
      console.error('Erro ao inserir dados:', err);
      res.status(500).send('Erro ao salvar no banco');
    } else {
      console.log('Usuário cadastrado com sucesso!');
      res.send('Cadastro realizado com sucesso!');
    }
  });
});


app.listen(PORT, () => console.log(`🚀 Servidor rodando em http://localhost:${PORT}`));