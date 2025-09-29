import React from 'react';
import './HeroSection.css';
import backgroundImage from '../assets/hero-background.jpg';

function HeroSection() {
  return (
    <section className="hero-section">
      {/* ПЕРЕИМЕНОВЫВАЕМ ЭТОТ DIV */}
      <div className="hero-overlay"></div>
      
      <img src={backgroundImage} alt="Игровой мир" className="hero-bg-image" />
      <div className="hero-shadow"></div>
      <div className="hero-content">
        <div className="server-logo-gradient"></div>
        <p className="server-description">
          Погрузись в уникальный мир приключений, технологий и сражений.
        </p>
        <button className="play-button">Играть</button>
      </div>
    </section>
  );
}

export default HeroSection;