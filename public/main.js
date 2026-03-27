// Inicialização de dados
let lancamentos = JSON.parse(localStorage.getItem('lancamentos')) || [];
let metas = JSON.parse(localStorage.getItem('metas')) || [];

// --- FUNÇÕES DE CÁLCULO ---
function atualizarResumo() {
    const receitas = lancamentos
        .filter(l => l.tipo === 'receita')
        .reduce((acc, cur) => acc + parseFloat(cur.valor), 0);
    
    const despesas = lancamentos
        .filter(l => l.tipo === 'despesa')
        .reduce((acc, cur) => acc + parseFloat(cur.valor), 0);

    const saldo = receitas - despesas;

    if(document.getElementById('resumo-receita')) {
        document.getElementById('resumo-receita').innerText = `R$ ${receitas.toFixed(2)}`;
        document.getElementById('resumo-despesa').innerText = `R$ ${despesas.toFixed(2)}`;
        document.getElementById('saldo-total').innerText = `R$ ${saldo.toFixed(2)}`;
    }
}

// --- LANÇAMENTOS ---
function salvarLancamento(e) {
    e.preventDefault();
    const novo = {
        id: Date.now(),
        tipo: document.getElementById('tipo').value,
        descricao: document.getElementById('desc').value,
        valor: document.getElementById('valor').value,
        data: document.getElementById('data').value,
        categoria: document.getElementById('categoria-select').value
    };

    lancamentos.push(novo);
    localStorage.setItem('lancamentos', JSON.stringify(lancamentos));
    location.reload(); // Recarrega para atualizar listas
}

function renderizarLancamentos(filtro = 'todos') {
    const container = document.getElementById('transactions-container');
    if (!container) return;

    let lista = lancamentos;
    if (filtro !== 'todos') lista = lancamentos.filter(l => l.tipo === filtro);

    container.innerHTML = lista.map(l => `
        <div class="transaction-item card" style="display:flex; justify-content:space-between; margin-bottom:10px;">
            <span><strong>${l.descricao}</strong> <br> <small>${l.categoria}</small></span>
            <span class="${l.tipo === 'receita' ? 'positive' : 'negative'}">
                ${l.tipo === 'receita' ? '+' : '-'} R$ ${parseFloat(l.valor).toFixed(2)}
            </span>
        </div>
    `).join('');
}

// --- METAS ---
function salvarMeta(e) {
    e.preventDefault();
    const meta = {
        id: Date.now(),
        nome: document.getElementById('meta-nome').value,
        alvo: parseFloat(document.getElementById('meta-alvo').value),
        atual: parseFloat(document.getElementById('meta-atual').value),
        prazo: document.getElementById('meta-prazo').value
    };
    metas.push(meta);
    localStorage.setItem('metas', JSON.stringify(metas));
    location.reload();
}

function apagarMeta(id) {
    metas = metas.filter(m => m.id !== id);
    localStorage.setItem('metas', JSON.stringify(metas));
    location.reload();
}

function renderizarMetas() {
    const container = document.getElementById('metas-grid');
    if (!container) return;

    container.innerHTML = metas.map(m => {
        const progresso = (m.atual / m.alvo) * 100;
        return `
            <div class="card meta-card">
                <button class="btn-delete" onclick="apagarMeta(${m.id})">Apagar</button>
                <h4>${m.nome}</h4>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progresso > 100 ? 100 : progresso}%"></div>
                </div>
                <p><small>Alvo: R$ ${m.alvo} | Atual: R$ ${m.atual}</small></p>
                <small>Prazo: ${new Date(m.prazo).toLocaleDateString('pt-BR')}</small>
            </div>
        `;
    }).join('');
}

// Inicializar ao carregar
document.addEventListener('DOMContentLoaded', () => {
    atualizarResumo();
    renderizarLancamentos();
    renderizarMetas();
});