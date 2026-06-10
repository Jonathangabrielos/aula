import React, { useState } from 'react';
import './App.css';

function App() {
    const [nome, setNome] = useState('');
    const [selecao, setSelecao] = useState('');
    const [enviado, setEnviado] = useState(false);

    const enviarPalpite = (event) => {
        event.preventDefault();

        if (!nome.trim() || !selecao) {
            setEnviado(false);
            return;
        }

        setEnviado(true);
    };

    return (
        <div className="App">
            <main className="container">
                <section className="card">
                    <h1>Quem pode ganhar a Copa?</h1>
                    <p>Escolha uma selecao favorita e envie seu palpite.</p>

                    <form onSubmit={enviarPalpite}>
                        <label htmlFor="nome">Seu nome</label>
                        <input
                            id="nome"
                            type="text"
                            value={nome}
                            onChange={(event) => {
                                setNome(event.target.value);
                                setEnviado(false);
                            }}
                            placeholder="Digite seu nome"
                            required
                        />

                        <label htmlFor="selecao">Selecao</label>
                        <select
                            id="selecao"
                            value={selecao}
                            onChange={(event) => {
                                setSelecao(event.target.value);
                                setEnviado(false);
                            }}
                        >
                            <option value="">Selecione uma opcao</option>
                            <option value="Brasil">Brasil</option>
                            <option value="Argentina">Argentina</option>
                            <option value="Franca">Franca</option>
                            <option value="Alemanha">Alemanha</option>
                            <option value="Espanha">Espanha</option>
                            <option value="Inglaterra">Inglaterra</option>
                            <option value="Portugal">Portugal</option>
                            <option value="Italia">Italia</option>
                            <option value="Holanda">Holanda</option>
                            <option value="Uruguai">Uruguai</option>
                            <option value="Croacia">Croacia</option>
                            <option value="Belgica">Belgica</option>
                        </select>

                        <button type="submit">Enviar</button>
                    </form>

                    {enviado && (
                        <p className="mensagem">
                            Palpite enviado, {nome.trim()}! Voce escolheu {selecao} como possivel campea da Copa.
                        </p>
                    )}
                </section>
            </main>
        </div>
    );
}

export default App;
