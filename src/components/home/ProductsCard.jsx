
import '../../styles/productsCard.css';

import coracaoFavoritos from '../../assets/img/coracaoFavoritos.svg';
import coracaoFavoritosVerde from '../../assets/img/coracaoFavoritoVerde.svg';

import Favoritos from '../../context/FavoritosContexto';
import { Link } from 'react-router-dom';

function ProductsCard({ image, title, reference, slug }) {

    const {
        adicionarFavorito,
        removerFavorito,
        ehFavorito
    } = Favoritos.usarFavoritos();

    const favorito = ehFavorito(slug);

    function alternarFavorito() {
        const produto = {
            id: slug,
            image,
            title,
            reference,
            slug
        };

        if (favorito) {
            removerFavorito(slug);
        } else {
            adicionarFavorito(produto);
        }
    }

    return (
        <article className="product-card">

            <button
                type="button"
                className="favorite-btn"
                onClick={alternarFavorito}
                aria-label={
                    favorito
                        ? 'Remover dos favoritos'
                        : 'Adicionar aos favoritos'
                }
                aria-pressed={favorito}
            >
                <img
                    src={
                        favorito
                            ? coracaoFavoritosVerde
                            : coracaoFavoritos
                    }
                    alt=""
                />
            </button>

            <div className="product-image">
                <img src={image} alt={title} />
            </div>

            <div className="product-content">

                <h3>{title}</h3>

                <span>{reference}</span>

                <Link
                    to={`/produto/${slug}`}
                    className="btn-veja-mais"
                >
                    Veja Mais
                </Link>

            </div>

        </article>
    );
}

export default ProductsCard;
