import React from 'react';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* 1. Левая колонка: Копирайт */}
        <p className="copyright">© {currentYear} KraftOK. Все права защищены.</p>
        
        {/* 2. Центральная колонка: Виджеты */}
        <div className="footer-widgets">
          <a href="https://hotmc.ru/minecraft-server-180614" target="_blank" rel="noopener noreferrer">
            <img 
              src="https://kraftok.pro/wp-content/uploads/2025/05/HOTMC.png" 
              alt="HOTMC Rating" 
              width="150" 
              height="60" 
            />
          </a>
          <a href="https://minecraftrating.ru/server/63038/" target="_blank" rel="noopener noreferrer">
            <img 
              src="https://minecraftrating.ru/templates/theme/images/widgets/widget2.png" 
              alt="MinecraftRating.ru" 
              width="150" 
              height="31" 
            />
          </a>
        </div>
        
        {/* 3. Правая колонка: Навигация */}
        <nav className="footer-nav">
          <a href="#map" className="footer-link">Карта</a>
          <a href="#discord" className="footer-link">Discord</a>
          <a href="#stats" className="footer-link">Статистика</a>
          <a href="#donate" className="footer-link">Донат</a>
          <a href="#profile" className="footer-link">Кабинет</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;