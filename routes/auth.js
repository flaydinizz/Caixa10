const express = require('express');
const router = express.Router();

// Rota de Login
router.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username === 'adm' && password === '123') {
        req.session.authenticated = true;
        res.json({ success: true });
    } else {
        res.status(401).json({ success: false, message: 'Login ou senha inválidos' });
    }
});

// Rota de Logout
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

module.exports = router;