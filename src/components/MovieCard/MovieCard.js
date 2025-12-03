import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  // Fonction pour générer les étoiles
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating / 2);
    const halfStar = rating % 2 >= 1;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<span key={i} className="star full">★</span>);
      } else if (i === fullStars && halfStar) {
        stars.push(<span key={i} className="star half">★</span>);
      } else {
        stars.push(<span key={i} className="star empty">★</span>);
      }
    }
    
    return stars;
  };

  return (
    <div className="movie-card">
      <div className="movie-poster">
        {movie.posterURL ? (
          <img src={movie.posterURL} alt={movie.titre} onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster';
          }} />
        ) : (
          <div className="no-poster">Aucune affiche disponible</div>
        )}
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.titre}</h3>
        <div className="movie-meta">
          <span className="movie-year">{movie.année}</span>
          <span className="movie-duration">{movie.durée}</span>
        </div>
        <div className="movie-rating">
          <div className="stars">{renderStars(movie.note)}</div>
          <span className="rating-value">{movie.note.toFixed(1)}/10</span>
        </div>
        <div className="movie-genres">
          {movie.genre && movie.genre.map((genre, index) => (
            <span key={index} className="genre-tag">{genre}</span>
          ))}
        </div>
        <p className="movie-description">{movie.description}</p>
      </div>
    </div>
  );
};

export default MovieCard;