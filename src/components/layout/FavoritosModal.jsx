
import Favoritos from '../../context/FavoritosContexto';

import {
    X,
    Trash2,
    Heart,
    ShoppingBag
} from 'lucide-react';

import '../../styles/favoritos.css';

function FavoritosModals({ aoFechar }) {

    const {
        favoritos,
        removerFavorito
    } = Favoritos.usarFavoritos();

    function solicitarOrcamento() {

        const listaProdutos = favoritos
            .map((produto, indice) => {
                return `${indice + 1}. ${produto.title} - ${produto.reference}`;
            })
            .join('\n');

        const mensagem =
            `Olá! Gostaria de solicitar um orçamento dos seguintes produtos da Renoforma:\n\n${listaProdutos}\n\nAguardo o retorno. Obrigado!`;

        const url =
            `https://wa.me/5511999526448?text=${encodeURIComponent(mensagem)}`;

        window.open(url, '_blank', 'noopener,noreferrer');
    }

    return (
        <div
            className="favoritos-overlay"
            onClick={aoFechar}
        >

            <div
                className="favoritos-modal"
                onClick={(evento) => evento.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="titulo-favoritos"
            >

                {/* CABEÇALHO */}

                <div className="favoritos-modal-header">

                    <div>
                        <h2 id="titulo-favoritos">
                            Produtos de interesse
                        </h2>

                        <p>Seus produtos selecionados</p>
                    </div>

                    <button
                        className="favoritos-fechar"
                        onClick={aoFechar}
                        aria-label="Fechar favoritos"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* ESTADO VAZIO */}

                {favoritos.length === 0 ? (

                    <div className="favoritos-vazio">

                        <Heart size={45} />

                        <h3>Nenhum produto selecionado</h3>


                    </div>

                ) : (

                    <>

                        {/* LISTA DE PRODUTOS */}

                        <div className="favoritos-lista">

                            {favoritos.map((produto) => (

                                <div
                                    className="favoritos-produto"
                                    key={produto.id}
                                >

                                    <div className="favoritos-produto-imagem">

                                        <img
                                            src={produto.image}
                                            alt={produto.title}
                                        />

                                    </div>

                                    <div className="favoritos-produto-info">

                                        <h3>{produto.title}</h3>

                                        <span>{produto.reference}</span>

                                    </div>

                                    <button
                                        className="favoritos-remover"
                                        onClick={() =>
                                            removerFavorito(produto.id)
                                        }
                                        aria-label={`Remover ${produto.title}`}
                                    >
                                        <Trash2 size={19} />
                                    </button>

                                </div>

                            ))}

                        </div>

                        {/* RODAPÉ */}

                        <div className="favoritos-rodape">

                            <div className="favoritos-total">

                                <span>Total de produtos</span>

                                <strong>{favoritos.length}</strong>

                            </div>

                            <button
                                className="favoritos-orcamento"
                                onClick={solicitarOrcamento}
                            >
                                <ShoppingBag size={19} />

                                Solicitar orçamento
                            </button>

                        </div>

                    </>

                )}

            </div>

        </div>
    );
}

export default FavoritosModals;
