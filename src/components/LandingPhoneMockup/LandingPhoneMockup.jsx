import React from 'react'
import phoneImage from '../../assets/16Pro-Mockup.png'
import './LandingPhoneMockup.css'

const LandingPhoneMockup = () => {
  return (
    <div className="landing-phone-mockup">
      <div className="landing-phone-mockup__container">
        <div className="landing-phone-mockup__phone-wrapper">
          <img 
            src={phoneImage} 
            alt="Phone Mockup" 
            className="landing-phone-mockup__phone-image"
          />
        </div>
      </div>
    </div>
  );
};

export default LandingPhoneMockup;

