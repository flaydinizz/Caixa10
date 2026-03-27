const express = require('express');
const session = require('express-session');
const path = require('path');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = 3000;

// Configuração de Sessão
app.use(session({
    secret: 'caixa10-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // false para localhost
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Servir arquivos estáticos da pasta public
app.use(express.static(path.join(__dirname, 'public')));

// Middleware de Proteção de Rota
const checkAuth = (req, res, next) => {
    if (req.session.authenticated) {
        next();
    } else {
        res.redirect('/');
    }
};

// Rotas
app.use('/', authRoutes);

app.get('/dashboard', checkAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Caixa10 rodando em http://localhost:${PORT}`);
});

app.get('/metas', checkAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'metas.html'));
});