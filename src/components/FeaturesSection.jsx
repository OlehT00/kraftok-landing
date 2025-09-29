import React from 'react';
import './FeaturesSection.css';

// Импортируем иконки. Gi = Game Icons, Io5 = Ionicons 5
import { GiCrossedSwords, GiMineWagon, GiAnvil, GiDragonHead } from 'react-icons/gi';
import { IoRocketSharp, IoSettingsSharp } from 'react-icons/io5';

// Создаем массив с нашими "фичами". Это очень удобно для расширения!
const featuresData = [
  {
    icon: <GiCrossedSwords />,
    title: "Разнообразие оружия",
    description: "Сотни видов кастомизируемого оружия, от мечей до футуристических бластеров."
  },
  {
    icon: <IoRocketSharp />,
    title: "Военная техника",
    description: "Управляй танками, вертолетами и истребителями. Устрой настоящую войну!"
  },
  {
    icon: <IoSettingsSharp />,
    title: "Сложные механизмы",
    description: "Строй автоматизированные заводы, ядерные реакторы и сложные логистические сети."
  },
  {
    icon: <GiMineWagon />,
    title: "Продуманная добыча",
    description: "Глубокая система ресурсов с уникальными рудами и методами их переработки."
  },
  {
    icon: <GiDragonHead />,
    title: "Уникальные боссы",
    description: "Сражайся с могущественными боссами, созданными специально для нашего сервера."
  },
  {
    icon: <GiAnvil />,
    title: "Глубокий крафт",
    description: "Многоуровневая система крафта, где каждый предмет имеет значение."
  }
];

function FeaturesSection() {
  return (
    <section className="features-section">
      <h2 className="features-title">
        Чем мы <span>уникальны?</span>
      </h2>
      <div className="features-grid">
        {/* Проходим по массиву и создаем карточку для каждого элемента */}
        {featuresData.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <h3 className="feature-card-title">{feature.title}</h3>
            <p className="feature-card-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturesSection;