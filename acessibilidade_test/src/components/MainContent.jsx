// src/components/MainContent.jsx
import React from 'react';
import Card from './Card'; 
import './MainContent.css'; 

function MainContent() {
  return (
    <main className="main-content">
      <div className="card-container">
        <Card
          image="https://wallpapers.com/images/featured/imagens-de-paisagens-a3hr6gk3xfx36dyg.jpg"
          title="Card 1"
        />
        <Card
          image="https://media.istockphoto.com/id/1129473522/pt/foto/colorful-panoramic-mountain-view-at-sunrise.jpg?s=612x612&w=0&k=20&c=K8vSoS4nLRuQQrwR7X02pf4KpU5tYesZBuN-Hmb0X_U="
          title="Card 2"
        />
        <Card
          image="https://static.nationalgeographicbrasil.com/files/styles/image_3200/public/maravillas-da-amazonia.jpeg.webp?w=1600&h=900"
          title="Card 3"
        />
      </div>
    </main>
  );
}

export default MainContent;