import React from 'react';
import './HeroSection.css';
import backgroundImage from '../assets/hero-background.jpg';

// 1. Принимаем onPlayClick как свойство (пропс)
function HeroSection({ onPlayClick }) {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <img src={backgroundImage} alt="Игровой мир" className="hero-bg-image" />
      <div className="hero-shadow"></div>
      <div className="hero-content">
        <div className="server-logo-gradient"></div>
        <p className="server-description">
          Погрузись в уникальный мир приключений, технологий и сражений.
        </p>
        
        {/* 2. Добавляем onClick к кнопке */}
        <button className="play-button" onClick={onPlayClick}>
          Играть
        </button>

      </div>
    </section>
  );
}

export default HeroSection;