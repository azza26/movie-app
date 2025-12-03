import React from 'react';
import './Filter.css';

const Filter = ({ filterTitle, filterNote, onTitleChange, onNoteChange }) => {
  return (
    <div className="filter">
      <div className="filter-header">
        <h3>🔍 Filtrer les Films</h3>
      </div>
      
      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="title-filter">
            <span className="filter-icon">📝</span> Recherche par titre
          </label>
          <input
            type="text"
            id="title-filter"
            placeholder="Entrez le titre d'un film..."
            value={filterTitle}
            onChange={(e) => onTitleChange(e.target.value)}
            className="filter-input"
          />
        </div>
        
        <div className="filter-group">
          <label htmlFor="rating-filter">
            <span className="filter-icon">⭐</span> Note minimum: <span className="note-display">{filterNote.toFixed(1)}</span>
          </label>
          <div className="slider-container">
            <input
              type="range"
              id="rating-filter"
              min="0"
              max="10"
              step="0.5"
              value={filterNote}
              onChange={(e) => onNoteChange(parseFloat(e.target.value))}
              className="filter-slider"
            />
            <div className="slider-scale">
              <span>0</span>
              <span>5</span>
              <span>10</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="filter-stats">
        <div className="stat-item">
          <span className="stat-label">Note minimale:</span>
          <span className="stat-value">{filterNote.toFixed(1)}/10</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Recherche:</span>
          <span className="stat-value">{filterTitle || "Aucune"}</span>
        </div>
      </div>
    </div>
  );
};

export default Filter;