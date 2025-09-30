import React from 'react';
import './StartGameModal.css';
import { IoClose } from 'react-icons/io5';

function StartGameModal({ isOpen, onClose }) {
  // Если окно не должно быть открыто, ничего не рендерим
  if (!isOpen) {
    return null;
  }

  return (
    // Оверлей, который затемняет фон
    <div className="modal-overlay" onClick={onClose}>
      {/* Контентная часть окна. e.stopPropagation() не дает окну закрыться при клике на него самого */}
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}>
          <IoClose />
        </button>
        
        <h2 className="modal-title">Начать игру</h2>
        
        <div className="steps-container">
          {/* Шаг 1 */}
          <div className="step-item">
            <div className="step-number">1</div>
            <div className="step-text">
              <h3>Зарегистрируйся</h3>
              <p>и подтверди почту, чтобы получить доступ ко всем возможностям</p>
            </div>
            <a href="https://cabinet.kraftok.pro/register" target="_blank" rel="noopener noreferrer" className="step-button primary">
              Регистрация
            </a>
          </div>

          <hr className="step-divider" />

          {/* Шаг 2 */}
          <div className="step-item">
            <div className="step-number">2</div>
            <div className="step-text">
              <h3>Скачай лаунчер</h3>
              <p>Выбери подходящую версию для твоей операционной системы</p>
            </div>
            <div className="step-button-group">
              <a href="https://launcher.kraftok.pro/Launcher.exe" target="_blank" rel="noopener noreferrer" className="step-button secondary">
                Скачать .EXE
              </a>
              <a href="https://launcher.kraftok.pro/Launcher.jar" target="_blank" rel="noopener noreferrer" className="step-button secondary">
                Скачать .JAR
              </a>
            </div>
          </div>

          <hr className="step-divider" />

          {/* Шаг 3 */}
          <div className="step-item">
            <div className="step-number">3</div>
            <div className="step-text">
              <h3>Смени скин (по желанию)</h3>
              <p>Загрузи свой уникальный скин в личном кабинете</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StartGameModal;