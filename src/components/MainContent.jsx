import React from 'react';
import './MainContent.css';
import InfoSection from './InfoSection.jsx';
import FeaturesSection from './FeaturesSection.jsx'; // 1. Импортируем новую секцию

function MainContent() {
  return (
    <main className="main-content-wrapper">
      
      <InfoSection />
      
      {/* 2. Добавляем красивый разделитель */}
      <hr className="section-divider" />
      
      <FeaturesSection />

    </main>
  );
}

export default MainContent;