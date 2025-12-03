import React, { useState } from 'react';
import './AddMovie.css';

const AddMovie = ({ onAddMovie }) => {
  const [newMovie, setNewMovie] = useState({
    titre: '',
    description: '',
    posterURL: '',
    note: 5,
    genre: '',
    durée: '',
    année: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMovie({
      ...newMovie,
      [name]: name === 'note' ? parseFloat(value) : value
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!newMovie.titre.trim()) {
      newErrors.titre = 'Le titre est requis';
    }
    
    if (!newMovie.description.trim()) {
      newErrors.description = 'La description est requise';
    }
    
    if (newMovie.note < 0 || newMovie.note > 10) {
      newErrors.note = 'La note doit être entre 0 et 10';
    }
    
    if (newMovie.posterURL && !isValidUrl(newMovie.posterURL)) {
      newErrors.posterURL = "L'URL n'est pas valide";
    }
    
    return newErrors;
  };

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length === 0) {
      const movieToAdd = {
        id: Date.now(),
        ...newMovie,
        genre: newMovie.genre ? [newMovie.genre] : []
      };
      
      onAddMovie(movieToAdd);
      
      setNewMovie({
        titre: '',
        description: '',
        posterURL: '',
        note: 5,
        genre: '',
        durée: '',
        année: ''
      });
      
      setErrors({});
      alert('🎬 Film ajouté avec succès !');
    } else {
      setErrors(formErrors);
    }
  };

  const genresOptions = [
    'Action', 'Aventure', 'Comédie', 'Drame', 'Science-Fiction', 
    'Fantastique', 'Horreur', 'Thriller', 'Romance', 'Animation', 'Crime'
  ];

  return (
    <div className="add-movie-container">
      <h2 className="add-movie-title">🎬 Ajouter un Nouveau Film/Série</h2>
      
      <form onSubmit={handleSubmit} className="movie-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="titre">Titre *</label>
            <input
              type="text"
              id="titre"
              name="titre"
              placeholder="Ex: Interstellar"
              value={newMovie.titre}
              onChange={handleInputChange}
              className={errors.titre ? 'error' : ''}
            />
            {errors.titre && <span className="error-message">{errors.titre}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="année">Année</label>
            <input
              type="number"
              id="année"
              name="année"
              placeholder="Ex: 2014"
              value={newMovie.année}
              onChange={handleInputChange}
              min="1900"
              max="2024"
            />
          </div>

          <div className="form-group full-width">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              placeholder="Description du film/série..."
              value={newMovie.description}
              onChange={handleInputChange}
              rows="4"
              className={errors.description ? 'error' : ''}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="genre">Genre</label>
            <select
              id="genre"
              name="genre"
              value={newMovie.genre}
              onChange={handleInputChange}
            >
              <option value="">Sélectionner un genre</option>
              {genresOptions.map((genre, index) => (
                <option key={index} value={genre}>{genre}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="durée">Durée</label>
            <input
              type="text"
              id="durée"
              name="durée"
              placeholder="Ex: 169 min ou 2 saisons"
              value={newMovie.durée}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group full-width">
            <label htmlFor="posterURL">URL de l'Affiche</label>
            <input
              type="url"
              id="posterURL"
              name="posterURL"
              placeholder="https://exemple.com/poster.jpg"
              value={newMovie.posterURL}
              onChange={handleInputChange}
              className={errors.posterURL ? 'error' : ''}
            />
            {errors.posterURL && <span className="error-message">{errors.posterURL}</span>}
          </div>

          <div className="form-group full-width">
            <label htmlFor="note">
              Note: <span className="note-value">{newMovie.note.toFixed(1)}/10</span>
            </label>
            <div className="rating-slider-container">
              <input
                type="range"
                id="note"
                name="note"
                min="0"
                max="10"
                step="0.5"
                value={newMovie.note}
                onChange={handleInputChange}
                className="rating-slider"
              />
              <div className="slider-labels">
                <span>0</span>
                <span>5</span>
                <span>10</span>
              </div>
            </div>
            {errors.note && <span className="error-message">{errors.note}</span>}
          </div>
        </div>

        <button type="submit" className="submit-button">
          <span className="button-icon">➕</span> Ajouter le Film
        </button>
      </form>
    </div>
  );
};

export default AddMovie;