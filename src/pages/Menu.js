import React from 'react';
import { Link } from 'react-router-dom';
import './Menu.css';
import menuBackgroundGif from '../assets/menu-background.gif';

const Menu = ({ isDarkMode, toggleDarkMode }) => {
  return (
    <div 
      className="menu-container animate__animated animate__fadeIn"
      style={{ backgroundImage: `url(${menuBackgroundGif})` }}
    >
      <div className="menu-overlay"></div>
      <button className="toggle-dark-mode-menu" onClick={toggleDarkMode}>
        {isDarkMode ? '💡' : '🌙'}
      </button>
      <div className="menu-content">
        <h1 className="menu-title animate__animated animate__fadeInDown">
          Cartão de Perfil
        </h1>
        <p className="menu-subtitle animate__animated animate__fadeInUp animate__delay-1s">
          Crie, personalize e visualize seus cartões digitais com facilidade.
        </p>
        <div className="menu-options animate__animated animate__fadeInUp animate__delay-2s">
          <Link to="/generator" className="menu-button">
            <i className="fas fa-magic"></i>
            Criar Cartão
          </Link>
          <Link to="/cards" className="menu-button">
            <i className="fas fa-id-card"></i>
            Ver Meus Cartões
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Menu;