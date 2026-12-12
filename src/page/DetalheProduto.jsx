
import '../styles/DetalheProduto.css';

import CadeiraAdm from '../assets/img/CadeiraAdm.png';

// Componentes compartilhados
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Localizacao from '../components/home/Localizacao';
import { useState } from 'react';
import ModalOrcamento from '../components/home/ModalOrcamento';

function DetalheProduto() {
    const [modalAberto, setModalAberto] = useState(false);
  return (
    <>
      {/* Cabeçalho */}
      <Header />

      {/* Detalhes do produto */}
      <main className="detalhe-produto">

        {/* Galeria de imagens */}
        <section className="produto-galeria">

          <div className="produto-imagem-principal">
            <img
              src={CadeiraAdm}
              alt="Cadeira Presidente Brizza"
            />
          </div>

          <div className="produto-miniaturas">
            <img
              src={CadeiraAdm}
              alt="Vista frontal da cadeira"
            />

            <img
              src={CadeiraAdm}
              alt="Vista traseira da cadeira"
            />

            <img
              src={CadeiraAdm}
              alt="Detalhes da cadeira"
            />

            <img
              src={CadeiraAdm}
              alt="Cadeira em ambiente de escritório"
            />
          </div>

        </section>

        {/* Informações do produto */}
        <section className="produto-informacoes">

          <h1>PRESIDENTE BRIZZA</h1>

          <p className="produto-subtitulo">
            Conforto e sofisticação para o seu dia a dia no trabalho.
          </p>

          <div className="produto-ficha">

            <div className="produto-detalhe">
              <strong>Referência:</strong>
              <span>10</span>
            </div>

            <div className="produto-detalhe">
              <strong>Categoria:</strong>
              <span>Cadeiras Presidente</span>
            </div>

            <div className="produto-detalhe">
              <strong>Cores disponíveis:</strong>
              <span>Sob consulta</span>
            </div>

            <div className="produto-detalhe">
              <strong>Peso máximo:</strong>
              <span>150Kg</span>
            </div>

            <div className="produto-detalhe">
              <strong>Revestimento:</strong>
              <span>Tela mesh e tecido</span>
            </div>

            <div className="produto-descricao">

              <strong>Descrição técnica:</strong>

              <p>
                Rodízios: PA ou PU<br />
                Estrutura: Alumínio, Aço Cromado,
                Standard Diretor ou Itália<br />
                Mecanismo: Autocompensador, Relax,
                Back, Slider ou Syncron<br />
                Braços: Regulável, Regulável PU,
                Shift ou Shift PU<br />
                Encosto: Fixo ou Regulável<br />
                Apoio de cabeça: Opcional
              </p>

            </div>

          </div>

          <button
            className="produto-botao"
            type="button"
             onClick={() => setModalAberto(true)}
>
    SOLICITAR ORÇAMENTO
</button>

        </section>

      </main>

      {modalAberto && (
    <ModalOrcamento
        produto="PRESIDENTE BRIZZA"
        onClose={() => setModalAberto(false)}
    />
)}

      {/* Localização */}
      <Localizacao />

      {/* Rodapé */}
      <Footer />

    </>
  );
}

export default DetalheProduto;
