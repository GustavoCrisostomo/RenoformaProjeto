require('dotenv').config();
 
const app = require('../backend/app');
const db = require('./src/config/db');
 
const PORT = process.env.PORT || 3000;
 
// Inicia o servidor e testa a conexão
async function iniciarServidor() {
 
    try {
 
        await db.query('SELECT 1');
 
        console.log('MySQL conectado com sucesso! ✅');
 
        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });
 
    } catch (error) {
 
        console.error('Erro ao conectar ao MySQL:', error.message);
 
    }
 
}
 
iniciarServidor();