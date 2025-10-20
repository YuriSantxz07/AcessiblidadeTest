// src/components/Card.jsx
import React from 'react';
import './Card.css'; // Importa os estilos do Card

// Usamos desestruturação para pegar as props diretamente
function Card({ image, title }) {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />
      <div className="card-content">
        <h2 className="card-title">{title}</h2>
        <button className="card-button">Detalhes</button>
      </div>
    </div>
  );
}

export default Card;