document.getElementById('cadastroForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const dados = {
    nome: document.getElementById('nome').value,
    idade: document.getElementById('idade').value,
    email: document.getElementById('email').value,
    senha: document.getElementById('senha').value,
    endereco: document.getElementById('endereco').value,
  };

  const resposta = await fetch('/cadastro', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });

  const mensagem = await resposta.text();
  document.getElementById('mensagem').textContent = mensagem;
});