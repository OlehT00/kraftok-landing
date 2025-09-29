import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import './InfoSection.css';

import slide1 from '../assets/slide-1.jpg';
import slide2 from '../assets/slide-2.jpg';
import slide3 from '../assets/slide-3.jpg';

const images = [slide1, slide2, slide3];

function InfoSection() {
  // Возвращаем простые настройки для слайдера
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <section className="info-section">
      <div className="info-text-column">
        <h2 className="info-title">
          Планета Kraftok <span>уникальна</span>
        </h2>
        <p className="info-description">
          Наш мир — это не просто выживание. Это место, где каждая деталь, от ландшафта до механик крафта, создана вручную для максимального погружения. Исследуй древние руины, строй высокотехнологичные базы и сражайся с уникальными боссами, которых ты не найдешь больше нигде.
        </p>
      </div>
      <div className="info-carousel-column">
        {/* Убираем все лишние обертки */}
        <Slider {...settings}>
          {images.map((img, index) => (
            <div key={index}>
              <img src={img} alt={`Скриншот мира ${index + 1}`} className="carousel-image" />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default InfoSection;