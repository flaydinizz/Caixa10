// Mostrar erro de login
const params = new URLSearchParams(window.location.search);
const error = params.get('error');

if (error) {
  document.getElementById('error-msg').innerText = "Login ou senha inválidos";
}

let lancamentos = [
  { tipo: 'receita', descricao: 'Freela design', valor: 2000 },
  { tipo: 'despesa', descricao: 'Supermercado', valor: 500 },
  { tipo: 'receita', descricao: 'Cliente X', valor: 6000 }
];

function renderLista(filtro = 'todos') {
  const container = document.getElementById('lista-lancamentos');
  container.innerHTML = '';

  lancamentos
    .filter(l => filtro === 'todos' || l.tipo === filtro)
    .forEach(l => {
      const div = document.createElement('div');
      div.classList.add('lancamento', l.tipo);

      div.innerHTML = `
        <strong>${l.descricao}</strong><br>
        R$ ${l.valor}
      `;

      container.appendChild(div);
    });
}

function filter(tipo) {
  renderLista(tipo);
}

// MODAL
function openModal() {
  document.getElementById('modal').style.display = 'block';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

// CRIAR LANÇAMENTO
function criarLancamento() {
  const tipo = document.getElementById('tipo').value;
  const descricao = document.getElementById('descricao').value;
  const valor = document.getElementById('valor').value;

  lancamentos.push({ tipo, descricao, valor });

  closeModal();
  renderLista();
}

// INIT
renderLista();