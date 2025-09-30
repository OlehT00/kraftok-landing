import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// 1. Импортируем нашу иконку как переменную
import favicon from './assets/BombLogo.png';

// 2. Создаем новый тег <link>
const faviconLink = document.createElement('link');
faviconLink.rel = 'icon';
faviconLink.href = favicon; // 3. Vite сам подставит правильный путь

// Добавляем созданный тег в <head> документа
document.head.appendChild(faviconLink);


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)