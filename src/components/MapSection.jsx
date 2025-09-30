import React, { useState } from 'react'; // 1. Импортируем useState
import './MapSection.css';
import { BsMapFill } from 'react-icons/bs'; // Импортируем иконку для кнопки

function MapSection() {
  const mapUrl = "http://map.kraftok.pro:8123/";

  // 2. Создаем состояние, чтобы отслеживать, нужно ли загружать карту
  // По умолчанию - false (не нужно)
  const [loadMap, setLoadMap] = useState(false);

  return (
    <section className="map-section" id="map">
      <h2 className="map-title">
        Интерактивная <span>карта</span> мира
      </h2>
      <div className="map-container">
        {/* 3. Условие: показываем либо iframe, либо заглушку */}
        {loadMap ? (
          // Если loadMap === true, показываем iframe
          <iframe
            src={mapUrl}
            className="map-iframe"
            title="Интерактивная карта мира KraftOK"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        ) : (
          // Если loadMap === false, показываем заглушку
          <div className="map-placeholder">
            <button 
              className="load-map-button" 
              onClick={() => setLoadMap(true)} // По клику меняем состояние на true
            >
              <BsMapFill />
              Загрузить карту
            </button>
            <p className="placeholder-text">Карта будет загружена по вашему запросу</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default MapSection;