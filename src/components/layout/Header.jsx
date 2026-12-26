
import logo from '../../assets/img/logo-principal.svg';
import coração from '../../assets/img/icon-coração.png';

import { useState, useEffect, useRef } from 'react';

import {
    ChevronDown,
    Phone,
    Mail,
    MessageCircle
} from "lucide-react";

import Favoritos from '../../context/FavoritosContexto';
import FavoritosModals from '../layout/FavoritosModal';

import '../../styles/header.css';

function Header() {

    const [abrirProdutos, setAbrirProdutos] = useState(false);
    const [abrirContatos, setAbrirContatos] = useState(false);
    const [abrirFavoritos, setAbrirFavoritos] = useState(false);

    const produtosRef = useRef(null);
    const contatosRef = useRef(null);

    const { favoritos } = Favoritos.usarFavoritos();

    // Fecha dropdowns ao clicar fora
    useEffect(() => {

        const fecharDropdowns = (event) => {

            if (
                produtosRef.current &&
                !produtosRef.current.contains(event.target)
            ) {
                setAbrirProdutos(false);
            }

            if (
                contatosRef.current &&
                !contatosRef.current.contains(event.target)
            ) {
                setAbrirContatos(false);
            }

        };

        document.addEventListener('mousedown', fecharDropdowns);

        return () => {
            document.removeEventListener('mousedown', fecharDropdowns);
        };

    }, []);

    // Abre produtos e fecha contatos
    const toggleProdutos = () => {
        setAbrirProdutos(prev => !prev);
        setAbrirContatos(false);
    };

    // Abre contatos e fecha produtos
    const toggleContatos = () => {
        setAbrirContatos(prev => !prev);
        setAbrirProdutos(false);
    };

    // Fecha dropdown de produtos
    const fecharProdutos = () => {
        setAbrirProdutos(false);
    };

    // Abre modal de produtos de interesse
    const toggleFavoritos = () => {
        setAbrirFavoritos(true);
        setAbrirProdutos(false);
        setAbrirContatos(false);
    };

    return (

        <>
            <header className="header">

                <div className="header-content">

                    {/* LOGO */}

                    <div className="logo">
                        <img
                            src={logo}
                            alt="Logo da Renoforma"
                        />
                    </div>

                    {/* MENU CENTRAL */}

                    <div className="container-menu">

                        <nav className="menu">

                            <a href="#hero">Home</a>

                            <a href="#sobre-nos">Sobre Nós</a>

                            <a href="#nossos-servicos">Nossos Serviços</a>

                            {/* DROPDOWN PRODUTOS */}

                            <div
                                className="menu-dropdown"
                                ref={produtosRef}
                            >

                                <button
                                    className="menu-dropdown-trigger"
                                    onClick={toggleProdutos}
                                    aria-expanded={abrirProdutos}
                                    aria-haspopup="true"
                                >
                                    <span>Nossos Produtos</span>

                                    <ChevronDown
                                        size={18}
                                        className={abrirProdutos ? "seta-ativa" : ""}
                                    />
                                </button>

                                {abrirProdutos && (

                                    <div className="dropdown-produtos">

                                        <div className="categorias">

                                            <a href="#produtos" onClick={fecharProdutos}>Vision Gamer</a>
                                            <a href="#produtos" onClick={fecharProdutos}>Presidente Brizza</a>
                                            <a href="#produtos" onClick={fecharProdutos}>Secretária Sky - Addit</a>
                                            <a href="#produtos" onClick={fecharProdutos}>Diretor Pollux</a>
                                            <a href="#produtos" onClick={fecharProdutos}>Cadeiras Fixas</a>
                                            <a href="#produtos" onClick={fecharProdutos}>Sofás e Poltronas</a>
                                            <a href="#produtos" onClick={fecharProdutos}>Mesas e Estações</a>
                                            <a href="#produtos" onClick={fecharProdutos}>Macas e Mochos</a>
                                            <a href="#produtos" onClick={fecharProdutos}>Armários</a>

                                        </div>

                                    </div>

                                )}

                            </div>

                            {/* DROPDOWN CONTATOS */}

                            <div
                                className="menu-contatos"
                                ref={contatosRef}
                            >

                                <button
                                    className="contatos-btn"
                                    onClick={toggleContatos}
                                    aria-expanded={abrirContatos}
                                    aria-haspopup="true"
                                >
                                    <span>Contatos</span>

                                    <ChevronDown
                                        size={18}
                                        className={abrirContatos ? "seta-ativa" : ""}
                                    />
                                </button>

                                {abrirContatos && (

                                    <div className="dropdown-contatos">

                                        <div className="contato-item">
                                            <Phone size={18} />
                                            <a href="tel:+551159208723">
                                                (11) 5920-8723
                                            </a>
                                        </div>

                                        <div className="contato-item">
                                            <Phone size={18} />
                                            <a href="tel:+551159208107">
                                                (11) 5920-8107
                                            </a>
                                        </div>

                                        <div className="contato-item">
                                            <MessageCircle size={18} />
                                            <a
                                                href="https://wa.me/5511999526448"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                (11) 99952-6448
                                            </a>
                                        </div>

                                        <div className="contato-item">
                                            <Mail size={18} />
                                            <a href="mailto:giroforma@giroforma.com.br">
                                                giroforma@giroforma.com.br
                                            </a>
                                        </div>

                                    </div>

                                )}

                            </div>

                        </nav>

                    </div>

                    {/* PRODUTOS DE INTERESSE */}

                   
<div className="favorites">

    <button
        className="favorites-header-btn"
        onClick={toggleFavoritos}
        aria-label={`Abrir produtos de interesse. ${favoritos.length} produtos salvos`}
    >
        <img src={coração} alt="" />

        {favoritos.length > 0 && (
            <span className="favorites-counter">
                {favoritos.length}
            </span>
        )}
    </button>

    {abrirFavoritos && (
        <FavoritosModals
            aoFechar={() => setAbrirFavoritos(false)}
        />
    )}

</div>


                </div>

            </header>

        
        </>

    );

}

export default Header;
