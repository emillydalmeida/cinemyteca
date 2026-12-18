import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:3000/movies';
const filmeVazio = {
  titulo: '',
  diretor: '',
  ano: '',
  genero: '',
  sinopse: '',
  imagem: '',
  anotacao: '',
  nota: '',
};

export default function App() {
  const [filmes, setFilmes] = useState([]);
  const [termoBusca, setTermoBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [novoFilme, setNovoFilme] = useState(filmeVazio);
  const [erroCarregamento, setErroCarregamento] = useState('');
  const [erroFormulario, setErroFormulario] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    const carregarFilmes = async () => {
      try {
        const resposta = await fetch(API_URL);
        if (!resposta.ok) {
          throw new Error('Falha ao carregar os filmes.');
        }
        setFilmes(await resposta.json());
      } catch (error) {
        console.error('Erro ao carregar filmes:', error);
        setErroCarregamento('Não foi possível carregar os filmes. Verifique se o servidor está ativo.');
      } finally {
        setCarregando(false);
      }
    };

    carregarFilmes();
  }, []);

  const filmesFiltrados = filmes.filter(filme =>
    filme.titulo.toLowerCase().includes(termoBusca.trim().toLowerCase()));

  const atualizarCampo = event => {
    const { name, value } = event.target;
    setNovoFilme(filmeAtual => ({ ...filmeAtual, [name]: value }));
  };

  const adicionarFilme = async event => {
    event.preventDefault();
    setErroFormulario('');
    setSalvando(true);

    try {
      const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...novoFilme,
          ano: Number(novoFilme.ano),
          nota: Number(novoFilme.nota),
        }),
      });
      const dados = await resposta.json();
      if (!resposta.ok) {
        throw new Error(dados.error || 'Não foi possível adicionar o filme.');
      }

      setFilmes(filmesAtuais => [dados, ...filmesAtuais]);
      setErroCarregamento('');
      setTermoBusca('');
      setNovoFilme(filmeVazio);
      setModalAberto(false);
    } catch (error) {
      console.error('Erro ao adicionar filme:', error);
      setErroFormulario(error.message || 'Não foi possível adicionar o filme.');
    } finally {
      setSalvando(false);
    }
  };

  return (
    <>
      <div className="background">

        <header className="title">
          <div className="title-container">
            <h1>Cinemyteca</h1>
            <img className="bunny-png" src="/src/assets/bunny.gif" alt="" />
          </div>
        </header>

        <nav className="navbar"> 
          <form className="search-expand" role="search" onSubmit={event => event.preventDefault()}>
            <input
              type="search"
              value={termoBusca}
              onChange={event => setTermoBusca(event.target.value)}
              placeholder="Buscar..."
            />
          </form>
          <button
            type="button"
            aria-label="Adicionar filme"
            onClick={() => {
              setErroFormulario('');
              setModalAberto(true);
            }}
          >
            +
          </button>
        </nav>

        <main className="results">
          {erroCarregamento ? (
            <p className="empty-results">{erroCarregamento}</p>
          ) : carregando ? (
            <p className="empty-results">Carregando filmes...</p>
          ) : filmesFiltrados.length > 0 ? (
            <ul className="film-list">
              {filmesFiltrados.map(filme => (
                <li className="film-card" key={filme.id}>
                  <img src={filme.imagem} alt={`Pôster de ${filme.titulo}`} />
                  <h2>{filme.titulo}</h2>
                  <p>{filme.nota}/10</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-results">Nenhum filme encontrado.</p>
          )}
        </main>

        {modalAberto && (
          <div
            className="modal-backdrop"
            onKeyDown={event => {
              if (event.key === 'Escape') {
                setModalAberto(false);
              }
            }}
            onClick={event => {
              if (event.target === event.currentTarget) {
                setModalAberto(false);
              }
            }}
          >
            <section
              className="movie-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <div className="modal-header">
                <h2 id="modal-title">Adicionar filme</h2>
                <button type="button" autoFocus onClick={() => setModalAberto(false)}>
                  Fechar
                </button>
              </div>

              <form className="movie-form" onSubmit={adicionarFilme}>
                <label className="form-field">
                  Título
                  <input name="titulo" value={novoFilme.titulo} onChange={atualizarCampo} required />
                </label>
                <label className="form-field">
                  Diretor
                  <input name="diretor" value={novoFilme.diretor} onChange={atualizarCampo} required />
                </label>
                <label className="form-field">
                  Ano
                  <input
                    name="ano"
                    type="number"
                    min="1"
                    step="1"
                    value={novoFilme.ano}
                    onChange={atualizarCampo}
                    required
                  />
                </label>
                <label className="form-field">
                  Gênero
                  <input name="genero" value={novoFilme.genero} onChange={atualizarCampo} required />
                </label>
                <label className="form-field form-field-full">
                  Imagem (URL)
                  <input
                    name="imagem"
                    type="url"
                    value={novoFilme.imagem}
                    onChange={atualizarCampo}
                    placeholder="https://..."
                    required
                  />
                </label>
                <label className="form-field">
                  Nota (0 a 10)
                  <input
                    name="nota"
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    value={novoFilme.nota}
                    onChange={atualizarCampo}
                    required
                  />
                </label>
                <label className="form-field form-field-full">
                  Sinopse
                  <textarea
                    name="sinopse"
                    value={novoFilme.sinopse}
                    onChange={atualizarCampo}
                    rows="3"
                    required
                  />
                </label>
                <label className="form-field form-field-full">
                  Anotação
                  <textarea
                    name="anotacao"
                    value={novoFilme.anotacao}
                    onChange={atualizarCampo}
                    rows="3"
                    required
                  />
                </label>

                {erroFormulario && (
                  <p className="form-error form-field-full">{erroFormulario}</p>
                )}

                <div className="form-actions form-field-full">
                  <button type="submit" disabled={salvando}>
                    {salvando ? 'Salvando...' : 'Salvar filme'}
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}

      </div> 
    </>
  );
}
