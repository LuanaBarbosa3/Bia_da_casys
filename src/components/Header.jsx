import React from 'react';
import { Flower2 } from 'lucide-react';
import '../styles/Header.css';

const Header = () => {
  return (
    <header className="header glass-panel">
      <div className="header-content">
        <Flower2 color="var(--color-accent)" size={28} className="header-icon" />
        <h1 className="header-title">Bia da Candys</h1>
      </div>
    </header>
  );
};

export default Header;
