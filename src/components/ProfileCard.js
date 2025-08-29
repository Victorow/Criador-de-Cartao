import React from 'react';
import './ProfileCard.css';

const ProfileCard = ({ data, onDelete }) => {
  const handleImageError = (e) => {
    // Esconde a tag <img> se a URL quebrar, permitindo que o placeholder apareça (se aplicável)
    e.target.style.display = 'none';
  };

  return (
    <div className="profile-card animate__animated animate__fadeInUp">
      {onDelete && (
        <button className="delete-button" onClick={() => onDelete(data.id)}>
          &times;
        </button>
      )}
      <div className="card-header" style={{ backgroundImage: `url(${data.cardBannerUrl})` }}></div>
      <div className="card-body">
        {data.imagemPerfil ? (
          <img
            src={data.imagemPerfil}
            alt={`Foto de perfil de ${data.nome}`}
            className="profile-image"
            onError={handleImageError}
          />
        ) : (
          <div className="profile-image-placeholder">
            <i className="fas fa-user"></i>
          </div>
        )}
        <h1 className="profile-name">{data.nome || 'Seu Nome'}</h1>
        <h2 className="profile-title">{data.cargo || 'Seu Cargo'}</h2>
        <p className="profile-bio">{data.biografia || 'Sua biografia aparecerá aqui.'}</p>
        <div className="social-links">
          {data.githubUrl && (
              <a href={data.githubUrl} target="_blank" rel="noopener noreferrer" className="social-link github">
                  <i className="fab fa-github"></i> GitHub
              </a>
          )}
          {data.linkedinUrl && (
              <a href={data.linkedinUrl} target="_blank" rel="noopener noreferrer" className="social-link linkedin">
                  <i className="fab fa-linkedin"></i> LinkedIn
              </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;