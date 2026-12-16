const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
 
// Inicializa o Express
const app = express();
 
// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
 
// Rota inicial
app.get('/', (req, res) => {
    res.json({
        mensagem: 'Renoforma funcionando! 👍'
    });
});
 
module.exports = app;