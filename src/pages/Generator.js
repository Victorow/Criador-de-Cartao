import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProfileCard from '../components/ProfileCard';
import './Generator.css';

import lightBackgroundImage from '../assets/background.jpg';
import darkBackgroundImage from '../assets/background-dark.jpg';
import defaultCardBanner from '../assets/card-banner.jpg';

const Generator = ({ addCard, isDarkMode, toggleDarkMode }) => {
  const navigate = useNavigate();

  const [profileData, setProfileData] = useState({
    nome: '', cargo: '', biografia: '', imagemPerfil: '',
    cardBannerUrl: defaultCardBanner, githubUrl: '', linkedinUrl: ''
  });

  const [profileFileName, setProfileFileName] = useState('');
  const [bannerFileName, setBannerFileName] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      setProfileData(prev => ({ ...prev, [fieldName]: URL.createObjectURL(file) }));
      if (fieldName === 'imagemPerfil') {
        setProfileFileName(file.name);
      } else if (fieldName === 'cardBannerUrl') {
        setBannerFileName(file.name);
      }
    } else {
      if (fieldName === 'imagemPerfil') {
        setProfileFileName('');
      } else if (fieldName === 'cardBannerUrl') {
        setBannerFileName('');
      }
    }
  };

  const handleAddCard = (e) => {
    e.preventDefault();
    if (!profileData.nome) {
      alert('O nome é obrigatório!');
      return;
    }
    addCard(profileData);
    navigate('/cards');
  };

  return (
    <div 
      className="app-container animate__animated animate__fadeIn"
      style={{ backgroundImage: `url(${isDarkMode ? darkBackgroundImage : lightBackgroundImage})` }}
    >
      <Link to="/" className="back-to-menu-button">
        <i className="fas fa-arrow-left"></i> Voltar ao Menu
      </Link>
      <main className="main-content">
        <section className="form-section">
          <div className="form-header">
            <h1>Crie seu Perfil</h1>
            <button className="toggle-dark-mode" onClick={toggleDarkMode}>
              {isDarkMode ? '💡' : '🌙'}
            </button>
          </div>
          <form onSubmit={handleAddCard}>
            <label>Nome Completo</label>
            <input name="nome" type="text" value={profileData.nome} onChange={handleInputChange} placeholder="Digite seu nome aqui..."/>
            <label>Cargo / Título</label>
            <input name="cargo" type="text" value={profileData.cargo} onChange={handleInputChange} placeholder="Ex: Desenvolvedor(a) React"/>
            <label>Sua Biografia</label>
            <textarea name="biografia" value={profileData.biografia} onChange={handleInputChange} placeholder="Conte um pouco sobre você..." rows="3"/>
            <label>URL da Imagem de Perfil</label>
            <input name="imagemPerfil" type="text" value={profileData.imagemPerfil} onChange={handleInputChange} placeholder="Cole a URL ou envie um arquivo"/>
            <input 
                type="file" 
                accept="image/*" 
                onChange={(e) => handleImageUpload(e, 'imagemPerfil')} 
                className="input-file"
                data-file-name={profileFileName}
            />
            <label>URL da Faixa do Cartão</label>
            <input name="cardBannerUrl" type="text" value={profileData.cardBannerUrl} onChange={handleInputChange} placeholder="Cole a URL ou envie um arquivo"/>
            <input 
                type="file" 
                accept="image/*" 
                onChange={(e) => handleImageUpload(e, 'cardBannerUrl')} 
                className="input-file"
                data-file-name={bannerFileName}
            />
            <label>URL do Perfil no GitHub</label>
            <input name="githubUrl" type="text" value={profileData.githubUrl} onChange={handleInputChange} placeholder="Link do seu perfil no GitHub"/>
            <label>URL do Perfil no LinkedIn</label>
            <input name="linkedinUrl" type="text" value={profileData.linkedinUrl} onChange={handleInputChange} placeholder="Link do seu perfil no LinkedIn"/>
            <div className="button-group">
                <button type="submit" className="primary-button">
                    ✨ Salvar e Ver Cartões
                </button>
            </div>
          </form>
        </section>
        <section className="card-display-section">
          <h2>Pré-Visualização</h2>
          <ProfileCard data={profileData} />
        </section>
      </main>
    </div>
  );
};

export default Generator;