import React from 'react';
import { Link } from 'react-router-dom';
import ProfileCard from '../components/ProfileCard';
import './CardViewer.css';

import lightBackgroundImage from '../assets/background.jpg';
import darkBackgroundImage from '../assets/background-dark.jpg';

const CardViewer = ({ cardList, deleteCard, isDarkMode, toggleDarkMode }) => {
  return (
    <div 
      className="viewer-page-container animate__animated animate__fadeIn"
      style={{ backgroundImage: `url(${isDarkMode ? darkBackgroundImage : lightBackgroundImage})` }}
    >
      <div className="viewer-header">
        <Link to="/" className="back-to-menu-button">
          <i className="fas fa-arrow-left"></i> Voltar
        </Link>
        <h1>Meus Cartões ({cardList.length})</h1>
        <button className="toggle-dark-mode" onClick={toggleDarkMode}>
          {isDarkMode ? '💡' : '🌙'}
        </button>
      </div>
      {cardList.length > 0 ? (
        <div className="card-grid">
          {cardList.map(card => (
            <ProfileCard key={card.id} data={card} onDelete={deleteCard} />
          ))}
        </div>
      ) : (
        <div className="no-cards-message">
          <h2>Nenhum cartão criado ainda!</h2>
          <p>Vá para o gerador para criar seu primeiro cartão de perfil.</p>
          <Link to="/generator" className="menu-button">
            <i className="fas fa-magic"></i>
            Criar Cartão Agora
          </Link>
        </div>
      )}
    </div>
  );
};

export default CardViewer;