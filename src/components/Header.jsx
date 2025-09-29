import React from 'react';
import './Header.css';
import { BsMap, BsDiscord, BsFillCartFill, BsPersonCircle, BsBarChartFill } from 'react-icons/bs';

function Header() {
  const online = 123;
  const maxOnline = 1000;

  // Рассчитываем процент онлайна для полосы
  const onlinePercentage = (online / maxOnline) * 100;

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Левый блок: Онлайн - ИЗМЕНЕНИЯ ЗДЕСЬ */}
        <div className="online-status">
          <span className="online-count">{online} / {maxOnline}</span>
          {/* Наш новый прогресс-бар */}
          <div className="online-bar-bg">
            <div 
              className="online-bar-fill" 
              style={{ width: `${onlinePercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Правый блок: Навигация (без изменений) */}
        <nav className="main-nav">
          {/* ... все твои ссылки остаются здесь ... */}
          <a href="http://map.kraftok.pro:8123/" className="nav-link"><BsMap /><span>Карта</span></a>
          <a href="https://discord.gg/35hXHTa5NC" className="nav-link"><BsDiscord /><span>Discord</span></a>
          <a href="#stats" className="nav-link"><BsBarChartFill /><span>Статистика</span></a>
          <a href="https://cabinet.kraftok.pro" className="nav-link donate-button"><BsFillCartFill /><span>Донат</span></a>
          <a href="https://cabinet.kraftok.pro" className="nav-link"><BsPersonCircle /><span>Кабинет</span></a>
        </nav>
      </div>
    </header>
  );
}

export default Header;