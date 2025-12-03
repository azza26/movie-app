import React from 'react';
import MovieCard from '../MovieCard/MovieCard';
import './MovieList.css';

const MovieList = ({ movies }) => {
  if (!movies || movies.length === 0) {
    return (
      <div className="no-movies">
        <div className="no-movies-icon">🎬</div>
        <h3>Aucun film trouvé</h3>
        <p>Aucun film ne correspond à vos critères de recherche.</p>
        <p>Essayez de modifier vos filtres ou ajoutez un nouveau film.</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;