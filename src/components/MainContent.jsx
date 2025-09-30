import React from 'react';
import './MainContent.css';
import InfoSection from './InfoSection.jsx';
import FeaturesSection from './FeaturesSection.jsx';
import MapSection from './MapSection.jsx'; // 1. Импортируем

function MainContent() {
  return (
    <main className="main-content-wrapper">
      
      <InfoSection />
      
      <hr className="section-divider" />
      
      <FeaturesSection />

      <hr className="section-divider" /> 
      
      {/* 2. Добавляем секцию с картой */}
      <MapSection />

    </main>
  );
}

export default MainContent;