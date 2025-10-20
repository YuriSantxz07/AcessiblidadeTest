// src/components/Footer.jsx
import React from 'react';
import './Footer.css'; // Importa os estilos do Footer

function Footer() {
  return (
    <footer className="app-footer">
      <p>&copy; {new Date().getFullYear()} Meu App React. Todos os direitos reservados.</p>
    </footer>
  );
}

export default Footer;