import React, { useState } from 'react';
import MovieList from './components/MovieList/MovieList';
import Filter from './components/Filter/Filter';
import AddMovie from './components/AddMovie/AddMovie';
import { initialMovies } from './data/moviesData';
import './App.css';

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [filterTitle, setFilterTitle] = useState('');
  const [filterNote, setFilterNote] = useState(0);

  const handleAddMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.titre.toLowerCase().includes(filterTitle.toLowerCase());
    const matchesNote = filterNote === 0 || movie.note >= filterNote;
    return matchesTitle && matchesNote;
  });

  const handleResetFilters = () => {
    setFilterTitle('');
    setFilterNote(0);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🎬 Mon Cinéma - Films & Séries</h1>
          <p className="header-subtitle">Découvrez et gérez votre collection de films préférés</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <section className="controls-section">
            <div className="controls-header">
              <h2>Contrôles</h2>
              <button 
                onClick={handleResetFilters} 
                className="reset-filters-btn"
              >
                🔄 Réinitialiser les filtres
              </button>
            </div>
            
            <div className="controls-grid">
              <div className="control-card">
                <h3>Filtres</h3>
                <Filter
                  filterTitle={filterTitle}
                  filterNote={filterNote}
                  onTitleChange={setFilterTitle}
                  onNoteChange={setFilterNote}
                />
              </div>
              
              <div className="control-card">
                <h3>Ajouter un film</h3>
                <AddMovie onAddMovie={handleAddMovie} />
              </div>
            </div>
          </section>

          <section className="movies-section">
            <div className="section-header">
              <h2>
                {filteredMovies.length === movies.length 
                  ? `Tous les films (${movies.length})` 
                  : `Films filtrés (${filteredMovies.length}/${movies.length})`}
              </h2>
              <div className="section-stats">
                <span className="stat">🎬 {movies.length} films</span>
                <span className="stat">⭐ Moyenne: {(movies.reduce((sum, movie) => sum + movie.note, 0) / movies.length).toFixed(1)}/10</span>
              </div>
            </div>
            
            <MovieList movies={filteredMovies} />
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <p>© 2024 Mon Application Cinéma - Créée avec React</p>
          <p className="footer-info">
            <span>📱 Application responsive</span>
            <span>⚡ Utilise les React Hooks</span>
            <span>🎨 Interface moderne</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;