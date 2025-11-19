# 🧾 Projeto: Sistema de Cadastro de Usuários

## 📖 Descrição
Este projeto é uma aplicação web simples desenvolvida para realizar o **cadastro de usuários**.  
O sistema permite **inserir, consultar, alterar e excluir (CRUD)** informações em um banco de dados **MySQL** por meio de uma interface web feita em **HTML e CSS**, e um **backend em Node.js com Express**.

---

## 🖥️ Tecnologias Utilizadas
- **HTML5** — Estrutura do formulário de cadastro  
- **CSS3** — Estilização da página  
- **Node.js** — Ambiente de execução do JavaScript no servidor  
- **Express** — Framework para criação do servidor e rotas HTTP  
- **MySQL2** — Conexão e manipulação do banco de dados MySQL  
- **Body-Parser** — Leitura de dados enviados pelo formulário  

---

## ⚙️ Instalação e Configuração

## Pré-requisitos
Antes de começar, instale:
- [Node.js](https://nodejs.org/)
- [MySQL](https://dev.mysql.com/downloads/)

## Instalar dependências
npm init -y
npm install express mysql2 body-parser


## Configurar o banco de dados

Abra o MySQL Workbench.

Crie um novo banco de dados:

## Atualize as informações de conexão no seu arquivo index.js (ou config.js):

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'sua_senha',
    database: 'cadastro'
});

## Iniciar o servidor:
node index.js

## Acessar no navegador:
http://localhost:3000

## Instruções para o Usuário

Preencha os campos do formulário de cadastro.

Clique em Enviar para salvar os dados no banco de dados.

Utilize as opções do backend para consultar, editar ou excluir os registros.

## Integrantes da Equipe: 
-Arthur Siqueira
-Gabriel Dickson
-Gustavo Sousa
-João Victor Lima

Disciplina: Programação Web
Professor: Regiano