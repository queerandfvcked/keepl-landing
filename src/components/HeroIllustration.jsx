import React from 'react'

import homeImage from '../assets/home.png'

import mockupImage from '../assets/mockup.png'



const HeroIllustration = () => {

  return (

    <div className="landing-hero-illustration">

      <div className="landing-hero-images">

        <img 

          src={homeImage} 

          alt="Keepl App Interface" 

          className="landing-hero-image"

        />

        <img 

          src={mockupImage} 

          alt="Keepl Mobile App" 

          className="landing-hero-mockup"

        />

      </div>

    </div>

  );

};



export default HeroIllustration;

