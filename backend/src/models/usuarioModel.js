const db = require('../config/db');
 
// Buscar usuário pelo e-mail
async function getByEmail(email) {
    const [usuarios] = await db.execute(
        'SELECT id, nome, email, senha, cargo FROM usuarios WHERE email = ? LIMIT 1',
        [email]
    );
 
    return usuarios[0];
}
 
// Cadastrar novo usuário
async function create(usuario) {
    const { nome, email, senha, cargo } = usuario;
 
    const [resultado] = await db.execute(
        `INSERT INTO usuarios (nome, email, senha, cargo)
         VALUES (?, ?, ?, ?)`,
        [nome, email, senha, cargo]
    );
 
    return resultado.insertId;
}
 
module.exports = {
    getByEmail,
    create
};

