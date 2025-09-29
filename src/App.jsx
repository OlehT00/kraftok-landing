import Header from './components/Header.jsx';
import MainContent from './components/MainContent.jsx';
import Footer from './components/Footer.jsx';
import HeroSection from './components/HeroSection.jsx'; // 1. Импортируем HeroSection здесь
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      
      {/* 2. HeroSection теперь здесь, как полноэкранный блок */}
      <HeroSection /> 
      
      {/* MainContent будет содержать все остальные секции */}
      <MainContent /> 
      
      <Footer />
    </div>
  )
}

export default App;