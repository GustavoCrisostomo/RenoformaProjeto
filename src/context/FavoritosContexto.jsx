
import {
    createContext,
    useContext,
    useState,
    useEffect
} from 'react';

const FavoritosContexto = createContext(null);

function ProvedorFavoritos({ children }) {

    const [favoritos, setFavoritos] = useState(() => {
        const salvos = localStorage.getItem('renoforma-favoritos');

        return salvos ? JSON.parse(salvos) : [];
    });

    useEffect(() => {
        localStorage.setItem(
            'renoforma-favoritos',
            JSON.stringify(favoritos)
        );
    }, [favoritos]);

    function adicionarFavorito(produto) {

        const existe = favoritos.some(
            (item) => item.id === produto.id
        );

        if (existe) return;

        setFavoritos((anteriores) => [...anteriores, produto]);
    }

    function removerFavorito(id) {
        setFavoritos((anteriores) =>
            anteriores.filter((item) => item.id !== id)
        );
    }

    function ehFavorito(id) {
        return favoritos.some((item) => item.id === id);
    }

    return (
        <FavoritosContexto.Provider
            value={{
                favoritos,
                adicionarFavorito,
                removerFavorito,
                ehFavorito
            }}
        >
            {children}
        </FavoritosContexto.Provider>
    );
}

function usarFavoritos() {
    const contexto = useContext(FavoritosContexto);

    if (!contexto) {
        throw new Error(
            'usarFavoritos deve estar dentro de ProvedorFavoritos'
        );
    }

    return contexto;
}

const Favoritos = {
    ProvedorFavoritos,
    usarFavoritos
};

export default Favoritos;
