import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="hero-content">
        <span className="hero-badge">Doceria Gourmet</span>
        <h2>Doces feitos com amor,<br/> e um toque de girassol!</h2>
        <p>Faça sua encomenda de forma rápida e prática. Bolos, cookies e muito mais para deixar seu dia mais doce.</p>
      </div>
    </section>
  );
};

export default Hero;
