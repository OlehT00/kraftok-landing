
import React, { useState, useEffect } from 'react'; // 1. Импортируем useState и useEffect
import './Header.css';
import { BsMap, BsDiscord, BsFillCartFill, BsPersonCircle, BsBarChartFill } from 'react-icons/bs';

function Header() {
  // 2. Создаем "состояние" для хранения онлайна. Начальное значение - '...'
  const [online, setOnline] = useState('...');
  const maxOnline = 32; // Максимальный онлайн пока оставим статичным

  // 3. useEffect - здесь будет вся магия получения данных
  useEffect(() => {
    // Создаем функцию, которую мы сможем вызывать и сразу, и по таймеру
    const fetchOnline = async () => {
      try {
        // Формируем URL. Timestamp нужен, чтобы обходить кеширование
        const timestamp = Date.now();
        const url = `/api/up/world/world/${timestamp}`;

        console.log("Fetching online count..."); // Для отладки в консоли браузера

        const response = await fetch(url);
        
        // Проверяем, что сервер ответил успешно
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Обновляем наше состояние новым значением из JSON
        setOnline(data.currentcount);

      } catch (error) {
        console.error("Failed to fetch online count:", error);
        // Если произошла ошибка, можно показать прочерк или старое значение
        setOnline('??'); 
      }
    };

    // 4. Вызываем функцию СРАЗУ при первой загрузке компонента
    fetchOnline();

    // 5. Устанавливаем интервал, который будет вызывать эту функцию каждые 10 секунд
    const intervalId = setInterval(fetchOnline, 10000); // 10000 миллисекунд = 10 секунд

    // 6. ОЧЕНЬ ВАЖНО: функция очистки. Она сработает, когда компонент будет "умирать"
    // Это предотвращает утечки памяти и запуск сотен интервалов
    return () => clearInterval(intervalId);

  }, []); // Пустой массив [] означает, что этот useEffect выполнится только один раз при монтировании

  // Рассчитываем процент онлайна для полосы
  const onlinePercentage = (online / maxOnline) * 100;

  return (
    <header className="site-header">
      <div className="header-container">
        <div className="online-status">
          <span className="online-count">{online} / {maxOnline}</span>
          <div className="online-bar-bg">
            <div 
              className="online-bar-fill" 
              style={{ width: `${onlinePercentage}%` }}
            ></div>
          </div>
        </div>

        <nav className="main-nav">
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