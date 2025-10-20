// src/components/Header.jsx
import React from 'react';
import './Header.css'; // Importa os estilos do Header

function Header() {
  return (
    <header className="app-header">
      <h1 className="header-title">Big ASScessiblidade</h1>
      <nav className="header-nav">
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Sobre</a></li>
          <li><a href="#">Contato</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;