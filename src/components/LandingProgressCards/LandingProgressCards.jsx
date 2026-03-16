import React from 'react';
import './LandingProgressCards.css';

const LandingProgressCards = () => {
  const cards = [
    { id: 1, image: '/assets/card-1.png' },
    { id: 2, image: '/assets/card-2.png' },
    { id: 3, image: '/assets/card-3.png' },
    { id: 4, image: '/assets/card-4.png' }
  ];

  return (
    <div className="landing-progress-cards">
      <div className="landing-progress-cards__container">
        {cards.map((card, index) => (
          <div 
            key={card.id}
            className="landing-progress-cards__card"
            style={{ '--i': index }}
          >
            <img 
              src={card.image} 
              alt={`Progress card ${card.id}`}
              className="landing-progress-cards__card-image"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingProgressCards;
