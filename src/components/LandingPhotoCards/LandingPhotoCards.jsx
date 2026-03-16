import React from 'react';
import './LandingPhotoCards.css';

const LandingPhotoCards = () => {
  const photos = [
    { id: 1, image: '/assets/photo-1.png' },
    { id: 2, image: '/assets/photo-2.png' },
    { id: 3, image: '/assets/photo-3.png' }
  ];

  return (
    <div className="landing-photo-cards">
      {photos.map((photo, index) => (
        <div 
          key={photo.id}
          className={`landing-photo-cards__card landing-photo-cards__card--${index + 1}`}
        >
          <img 
            src={photo.image} 
            alt={`Photo ${photo.id}`}
            className="landing-photo-cards__card-image"
          />
        </div>
      ))}
    </div>
  );
};

export default LandingPhotoCards;
