
import { useState } from 'react';
import '../../styles/ModalOrcamento.css';

function ModalOrcamento({ produto, onClose }) {

    const [formulario, setFormulario] = useState({
        nome: '',
        email: '',
        telefone: '',
        quantidade: '1',
        mensagem: ''
    });

    const [enviado, setEnviado] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    }

    function handleSubmit(event) {
        event.preventDefault();

        // Por enquanto, apenas simula o envio.
        setEnviado(true);
    }

    return (
        <div className="modal-overlay" onClick={onClose}>

            <div
                className="modal-orcamento"
                onClick={(event) => event.stopPropagation()}
            >

                <button
                    className="modal-fechar"
                    type="button"
                    onClick={onClose}
                    aria-label="Fechar modal"
                >
                    ×
                </button>

                {enviado ? (

                    <div className="orcamento-sucesso">
                        <h2>Solicitação recebida!</h2>

                        <p>
                            Obrigado pelo interesse no produto {produto}.
                            Nossa equipe entrará em contato em breve.
                        </p>

                        <button type="button" onClick={onClose}>
                            FECHAR
                        </button>
                    </div>

                ) : (

                    <>
                        <h2>Solicitar orçamento</h2>

                        <p className="modal-subtitulo">
                            Preencha seus dados para receber uma proposta.
                        </p>

                        <div className="produto-selecionado">
                            <strong>Produto:</strong> {produto}
                        </div>

                        <form onSubmit={handleSubmit}>

                            <label htmlFor="nome">Nome completo</label>
                            <input
                                id="nome"
                                name="nome"
                                type="text"
                                value={formulario.nome}
                                onChange={handleChange}
                                placeholder="Digite seu nome"
                                required
                            />

                            <label htmlFor="email">E-mail</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={formulario.email}
                                onChange={handleChange}
                                placeholder="Digite seu e-mail"
                                required
                            />

                            <label htmlFor="telefone">Telefone / WhatsApp</label>
                            <input
                                id="telefone"
                                name="telefone"
                                type="tel"
                                value={formulario.telefone}
                                onChange={handleChange}
                                placeholder="(00) 00000-0000"
                                required
                            />

                            <label htmlFor="quantidade">Quantidade desejada</label>
                            <input
                                id="quantidade"
                                name="quantidade"
                                type="number"
                                min="1"
                                value={formulario.quantidade}
                                onChange={handleChange}
                                required
                            />

                            <label htmlFor="mensagem">Mensagem (opcional)</label>
                            <textarea
                                id="mensagem"
                                name="mensagem"
                                value={formulario.mensagem}
                                onChange={handleChange}
                                placeholder="Conte um pouco sobre sua necessidade"
                            />

                            <button className="btn-enviar-orcamento" type="submit">
                                ENVIAR SOLICITAÇÃO
                            </button>

                        </form>
                    </>
                )}

            </div>
        </div>
    );
}

export default ModalOrcamento;
