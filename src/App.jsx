import React, { useState } from 'react'; // 1. Импортируем useState
import Header from './components/Header.jsx';
import HeroSection from './components/HeroSection.jsx';
import MainContent from './components/MainContent.jsx';
import Footer from './components/Footer.jsx';
import StartGameModal from './components/StartGameModal.jsx'; // 2. Импортируем модальное окно
import './App.css';

function App() {
  // 3. Создаем состояние для модального окна
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Функции для управления окном
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="app-container">
      <Header />
      
      {/* 4. Передаем функцию openModal в HeroSection */}
      <HeroSection onPlayClick={openModal} /> 
      
      <MainContent /> 
      <Footer />

      {/* 5. Рендерим модальное окно и передаем ему состояние и функцию закрытия */}
      <StartGameModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  )
}

export default App;