
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './styles/global.css';
import App from './App.jsx';

import Favoritos from './context/FavoritosContexto';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Favoritos.ProvedorFavoritos>
            <App />
        </Favoritos.ProvedorFavoritos>
    </StrictMode>
);
