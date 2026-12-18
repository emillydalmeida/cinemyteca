import { useState } from 'react'
import './App.css'

export default function App() {

  const filmesTemporarios = [
    { id: 1, titulo: 'Filme 1', descricao: 'Descrição do Filme 1' },
    { id: 2, titulo: 'Filme 2', descricao: 'Descrição do Filme 2' },
    { id: 3, titulo: 'Filme 3', descricao: 'Descrição do Filme 3' },
  ];

  const [termoBusca, setTermoBusca] = useState('');

  const filmesFiltrados = filmesTemporarios.filter(filme =>
    filme.titulo.toLowerCase().includes(termoBusca.trim().toLowerCase()));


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
          <button>+</button>
        </nav>

        <main className="results">
          {filmesFiltrados.length > 0 ? (
            <ul className="film-list">
              {filmesFiltrados.map(filme => (
                <li className="film-card" key={filme.id}>
                  <h2>{filme.titulo}</h2>
                  <p>{filme.descricao}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-results">Nenhum filme encontrado.</p>
          )}
        </main>

      </div> 
    </>
  );
}
