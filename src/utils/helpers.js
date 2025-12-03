// Fonction pour générer un ID unique
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Fonction pour formater la note
export const formatRating = (rating) => {
  return rating.toFixed(1);
};

// Fonction pour obtenir la couleur en fonction de la note
export const getRatingColor = (rating) => {
  if (rating >= 8) return '#4CAF50'; // Vert
  if (rating >= 6) return '#FFC107'; // Orange
  return '#F44336'; // Rouge
};

// Fonction pour générer les étoiles
export const renderStars = (rating) => {
  const stars = [];
  const fullStars = Math.floor(rating / 2);
  const halfStar = rating % 2 >= 1;
  
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push({ type: 'full', key: i });
    } else if (i === fullStars && halfStar) {
      stars.push({ type: 'half', key: i });
    } else {
      stars.push({ type: 'empty', key: i });
    }
  }
  
  return stars;
};